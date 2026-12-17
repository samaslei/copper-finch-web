<script setup lang="ts">
import { COMPLIANCE_NAV_LINKS } from '~/data/compliance'
import {
  clearThemePreference,
  readThemePreference,
  saveThemePreference,
  type ThemePreference,
} from '~/utils/themePreference'

// The design has its own nav and footer.
definePageMeta({ layout: false })
useSeoMeta({
  title: 'Know your GWA before the grades drop',
  description: 'Akadi is a grade and GWA planner for Filipino college students.',
})

const { consent, initCookieConsent, openManageModal } = useCookieConsent()

// Sample data for the target-GWA preview.
const needed: Record<string, string> = { '1.75': '1.50', '2.00': '1.75', '2.25': '2.00', '2.50': '2.25', '3.00': '2.75' }
const target = ref('2.25')

const root = ref<HTMLElement>()
const heroGwa = ref<HTMLElement>()
const theme = ref<ThemePreference>()
const isDark = ref(false)

function toggleTheme() {
  isDark.value = !isDark.value
  theme.value = isDark.value ? 'dark' : 'light'
  saveThemePreference(theme.value, consent.value?.preferences === true)
}

function countDown(el: HTMLElement) {
  const end = parseFloat(el.textContent ?? '')
  if (Number.isNaN(end) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let start: number | undefined
  const step = (ts: number) => {
    start ??= ts
    const p = Math.min((ts - start) / 1400, 1)
    el.textContent = (5 - (5 - end) * (1 - (1 - p) ** 3)).toFixed(2)
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

let observer: IntersectionObserver | undefined
onMounted(() => {
  initCookieConsent()
  const saved = readThemePreference(consent.value?.preferences === true)
  if (saved) theme.value = saved
  isDark.value = theme.value ? theme.value === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches

  if (heroGwa.value) countDown(heroGwa.value)
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target: el } of entries) {
      if (!isIntersecting) continue
      el.classList.add('in')
      const gwa = el.querySelector<HTMLElement>('.gwa b')
      if (gwa) countDown(gwa)
      observer?.unobserve(el)
    }
  }, { threshold: 0.15 })
  root.value?.querySelectorAll<HTMLElement>('.c,.st,.faq,.sec h2').forEach((el, i) => {
    el.classList.add('rv')
    el.style.transitionDelay = `${(i % 3) * 90}ms`
    observer?.observe(el)
  })
})
watch(
  () => consent.value?.preferences,
  (preferencesAllowed) => {
    if (preferencesAllowed === false) {
      clearThemePreference()
    }
  },
)
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
<div id="top" ref="root" class="ak" :data-theme="theme">
<div class="w">
<nav><span class="logobox">Akadi</span><div><a href="#features">Features</a><a href="#how">How it works</a><a href="#faq">FAQ</a><button class="tg" id="tg" @click="toggleTheme" type="button" aria-label="Switch between light and dark mode" title="Switch light/dark"><svg v-if="isDark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button><a class="btn" href="#features">Explore features</a></div></nav>

<section class="hero">
<div>
<h1>Know your GWA <em class="sq">before</em> the grades drop.</h1>
<p>Preview a student-first academic planner for tracking subjects, estimating GWA, and planning for finals.</p>
<div class="row"><a class="btn" href="#features">Explore features</a><a class="btn alt" href="#features">See features</a></div>
</div>
<div class="stage">
<div class="float f1">Calculus II · need 2.00 ✓</div>
<div class="float f2">1.88 est. GWA</div>
<span class="badge flower dr" style="width:64px;height:64px;left:-6px;bottom:90px;animation-delay:-1s">1.60</span>
<span class="badge cloud dr" style="width:58px;height:58px;right:14px;bottom:130px;animation-delay:-3s">2.15</span>
<span class="badge sun dr" style="width:50px;height:50px;right:30px;top:210px;animation-delay:-2s">INC</span>
<span class="sp" style="top:90px;left:150px">✦</span><span class="sp" style="top:300px;right:60px;animation-delay:-1s">✦</span><span class="sp" style="top:200px;left:26px;animation-delay:-2s;font-size:16px">✦</span>
<div class="phone">
<h3 style="font-size:20px;color:var(--rust)">akadi</h3>
<h3>Four subjects. Two to watch.</h3>
<div class="gwa"><small>Estimated GWA · 6 of 14 units counted</small><b ref="heroGwa">1.88</b><div class="bar"><i></i></div></div>
<div class="mini"><span class="badge arch" style="width:38px;height:42px;font-size:13px">2.50</span><div><b>Calculus II</b>Needs 2.00 to reach 2.25</div></div>
<div class="mini"><span class="badge sun" style="width:38px;height:38px;font-size:11px">INC</span><div><b>Physics for Engineers</b>Pending · not in GWA</div></div>
</div>
</div>
</section>

<div class="mq"><div><span>Built for Philippine grading</span><span>1.00 to 5.00 scale</span><span>Midterm &amp; final weights</span><span>INC · DRP · Passing</span><span>Pomodoro focus timer</span><span>Know what you need on the final</span><span>Built for Philippine grading</span><span>1.00 to 5.00 scale</span><span>Midterm &amp; final weights</span><span>INC · DRP · Passing</span><span>Pomodoro focus timer</span><span>Know what you need on the final</span></div></div>

<section class="sec" id="features"><div class="w" style="padding:0"><span class="tag">Features</span><h2>Everything your semester needs.</h2><div class="bento">
<div class="c big mint"><h3>Track your scores</h3><p>Log quizzes, midterms and finals. See where every subject stands.</p>
<div class="sr first"><span>Data Structures</span><b>1.60</b><div class="pb"><i style="width:91%"></i></div></div>
<div class="sr"><span>Calculus II · midterm</span><b>1.75</b><div class="pb"><i style="width:82%"></i></div></div>
<div class="sr"><span>Purposive Communication</span><b>2.15</b><div class="pb"><i style="width:78%"></i></div></div>
<svg viewBox="0 0 270 80" width="100%" style="margin-top:14px;overflow:visible"><path class="ln" d="M6 14 C50 18 70 50 110 44 S170 26 200 46 S240 62 254 60" fill="none" stroke="var(--teal)" stroke-width="5" stroke-linecap="round"/><circle cx="254" cy="60" r="7" fill="var(--rust)"/></svg></div>
<div class="c big"><h3>Aim for a GWA</h3><p>Set the GWA you want. See the grades you need to get there.</p>
<div class="need"><div class="arch">{{ needed[target] }}<small>NEED</small></div><div><b>Aiming for {{ target }}</b><span>Now at 1.88 estimated GWA</span></div></div>
<div class="chips" role="group" aria-label="Target GWA"><i role="button" tabindex="0" :class="{ on: target === '1.75' }" :aria-pressed="target === '1.75'" @click="target = '1.75'" @keydown.enter="target = '1.75'" @keydown.space.prevent="target = '1.75'">1.75</i><i role="button" tabindex="0" :class="{ on: target === '2.00' }" :aria-pressed="target === '2.00'" @click="target = '2.00'" @keydown.enter="target = '2.00'" @keydown.space.prevent="target = '2.00'">2.00</i><i role="button" tabindex="0" :class="{ on: target === '2.25' }" :aria-pressed="target === '2.25'" @click="target = '2.25'" @keydown.enter="target = '2.25'" @keydown.space.prevent="target = '2.25'">2.25</i><i role="button" tabindex="0" :class="{ on: target === '2.50' }" :aria-pressed="target === '2.50'" @click="target = '2.50'" @keydown.enter="target = '2.50'" @keydown.space.prevent="target = '2.50'">2.50</i><i role="button" tabindex="0" :class="{ on: target === '3.00' }" :aria-pressed="target === '3.00'" @click="target = '3.00'" @keydown.enter="target = '3.00'" @keydown.space.prevent="target = '3.00'">3.00</i></div>
<div class="gwa" style="margin-top:18px"><small>Estimated GWA</small><b>1.88</b><div class="bar"><i></i></div></div></div>
<div class="c"><h3>Subjects</h3><p>Passing, in progress, INC or dropped, at a glance.</p><div class="g2"><div class="m"><span class="badge flower" style="width:62px;height:62px">1.60</span></div><div class="m"><span class="badge arch" style="width:56px;height:62px">2.50</span></div><div class="m"><span class="badge cloud" style="width:62px;height:62px">2.15</span></div><div class="m"><span class="badge sun" style="width:62px;height:62px">INC</span></div></div></div>
<div class="c teal"><h3>Focus</h3><p>Pomodoro and stopwatch, tied to each subject.</p><div class="timer">25:00</div></div>
<div class="c"><h3>Streak</h3><p>See how much you study each day.</p><div class="flames"><span><svg class="flame" viewBox="0 0 40 52" aria-hidden="true" style="animation-delay:-0.0s!important"><defs><linearGradient id="fgA" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d8330c"/><stop offset=".55" stop-color="#ff7a1a"/><stop offset="1" stop-color="#ffb02e"/></linearGradient></defs><path d="M20 2C22 14 36 20 36 34C36 44 29 50 20 50C11 50 4 44 4 34C4 26 9 22 12 16C13 22 16 24 17 24C16 16 17 8 20 2Z" fill="url(#fgA)"/><path class="in" d="M20 24C22 30 28 33 28 39C28 45 24 48 20 48C16 48 12 45 12 39C12 33 17 30 20 24Z" fill="#ffe27a"/></svg></span><span><svg class="flame" viewBox="0 0 40 52" aria-hidden="true" style="animation-delay:-0.2s!important"><path d="M20 2C22 14 36 20 36 34C36 44 29 50 20 50C11 50 4 44 4 34C4 26 9 22 12 16C13 22 16 24 17 24C16 16 17 8 20 2Z" fill="url(#fgA)"/><path class="in" d="M20 24C22 30 28 33 28 39C28 45 24 48 20 48C16 48 12 45 12 39C12 33 17 30 20 24Z" fill="#ffe27a"/></svg></span><span><svg class="flame" viewBox="0 0 40 52" aria-hidden="true" style="animation-delay:-0.4s!important"><path d="M20 2C22 14 36 20 36 34C36 44 29 50 20 50C11 50 4 44 4 34C4 26 9 22 12 16C13 22 16 24 17 24C16 16 17 8 20 2Z" fill="url(#fgA)"/><path class="in" d="M20 24C22 30 28 33 28 39C28 45 24 48 20 48C16 48 12 45 12 39C12 33 17 30 20 24Z" fill="#ffe27a"/></svg></span><span><svg class="flame" viewBox="0 0 40 52" aria-hidden="true" style="animation-delay:-0.6s!important"><path d="M20 2C22 14 36 20 36 34C36 44 29 50 20 50C11 50 4 44 4 34C4 26 9 22 12 16C13 22 16 24 17 24C16 16 17 8 20 2Z" fill="url(#fgA)"/><path class="in" d="M20 24C22 30 28 33 28 39C28 45 24 48 20 48C16 48 12 45 12 39C12 33 17 30 20 24Z" fill="#ffe27a"/></svg></span><span><svg class="flame" viewBox="0 0 40 52" aria-hidden="true" style="animation-delay:-0.8s!important"><path d="M20 2C22 14 36 20 36 34C36 44 29 50 20 50C11 50 4 44 4 34C4 26 9 22 12 16C13 22 16 24 17 24C16 16 17 8 20 2Z" fill="url(#fgA)"/><path class="in" d="M20 24C22 30 28 33 28 39C28 45 24 48 20 48C16 48 12 45 12 39C12 33 17 30 20 24Z" fill="#ffe27a"/></svg></span></div><div class="wk"><i style="height:40%"></i><i style="height:65%"></i><i style="height:50%"></i><i class="t" style="height:95%"></i><i style="height:70%"></i></div><div class="fire"><div class="sn"><b>5</b><span>day streak</span></div></div></div>
<div class="c mint task-card">
 <div class="feature-topline"><span class="mini-label">YOUR WEEK</span><span class="task-count">3 upcoming</span></div>
 <h3>Tasks & calendar</h3><p>Deadlines, quizzes and exams — all in one place.</p>
 <div class="calendar-panel">
  <div class="cal-head"><b>October 2026</b><span class="cal-arrows">‹ &nbsp; ›</span></div>
  <div class="cal-grid">
   <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
   <span class="muted-day">28</span><span class="muted-day">29</span><span class="muted-day">30</span><span>1</span><span>2</span><span class="event">3</span><span>4</span>
   <span>5</span><span>6</span><span class="event">7</span><span>8</span><span class="today">9</span><span>10</span><span>11</span>
   <span>12</span><span class="event">13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span>
  </div>
  <div class="calendar-legend"><span><i class="dot exam"></i>Exam</span><span><i class="dot task"></i>Task</span><span><i class="dot today-dot"></i>Today</span></div>
 </div>
 <div class="upcoming-list">
  <div class="upcoming-row"><span class="date-tile"><b>07</b><small>OCT</small></span><span class="upcoming-info"><b>Data Structures quiz</b><small>CS 211 · 9:00 AM</small></span><span class="event-tag quiz">Quiz</span></div>
  <div class="upcoming-row"><span class="date-tile"><b>09</b><small>OCT</small></span><span class="upcoming-info"><b>Calculus II problem set</b><small>MATH 102 · 11:59 PM</small></span><span class="event-tag task">Task</span></div>
 </div>
</div>
<div class="c profile-card">
 <div class="feature-topline"><span class="mini-label">YOUR SPACE</span><span class="sync-state"><i></i> Synced</span></div>
 <h3>Profile</h3><p>Your semester, account and preferences — neatly in one spot.</p>
 <div class="profile-hero">
  <div class="profile-avatar">A</div>
  <div class="profile-name"><b>Alex Student</b><small>Guest account · Sync anytime</small></div>
  <span class="profile-edit">Edit</span>
 </div>
 <div class="profile-stats">
  <div><small>CURRENT TERM</small><b>1st Sem</b><span>2026–27</span></div>
  <div><small>SUBJECTS</small><b>5</b><span>14 units</span></div>
 </div>
 <div class="profile-progress"><div><span>Semester progress</span><b>43%</b></div><i><span></span></i></div>
 <div class="profile-settings">
  <div><span>Appearance</span><b>Light mode <i class="toggle-on"></i></b></div>
  <div><span>Reminders</span><b>On <i class="toggle-on"></i></b></div>
  <div><span>Account & sync</span><b>Guest <span class="setting-arrow">›</span></b></div>
 </div>
</div>
</div></div></section>

<section class="sec" id="how"><div class="w" style="padding:0"><span class="tag">How it works</span><h2>Three simple steps.</h2><div class="steps">
<div class="st"><span class="badge flower" style="width:120px;height:120px"><a href="https://www.flaticon.com/free-icon/book-and-pencil_11256751" target="_blank" rel="noopener" aria-label="Book and pencil icon by SetitikPixelStudio on Flaticon"><img src="/img/step-add.webp" alt="Add subjects icon" style="display:block;width:62px;height:62px;object-fit:contain"></a></span><h3>Add</h3><p>Enter subjects, units and weights.</p></div>
<div class="st"><span class="badge arch" style="width:112px;height:128px"><svg width="70" height="70" viewBox="0 0 80 80" role="img" aria-label="Scorecard showing the 1.00 to 5.00 scale"><rect x="14" y="10" width="52" height="64" rx="9" fill="#fff"/><rect x="28" y="5" width="24" height="12" rx="5" fill="#231815"/><text x="22" y="37" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="13" fill="#231815">1.00</text><path d="M22 46H58" stroke="#c5f0e8" stroke-width="5" stroke-linecap="round"/><path d="M22 46H40" stroke="#006b5e" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="46" r="5" fill="#a84a27"/><text x="58" y="66" text-anchor="end" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="13" fill="#231815">5.00</text></svg></span><h3>Track scores</h3><p>Log scores as they come to estimate midterm and final grades.</p></div>
<div class="st"><span class="badge cloud" style="width:120px;height:120px"><a href="https://www.flaticon.com/free-icon/bullseye-with-target-symbol_65591" target="_blank" rel="noopener" aria-label="Bullseye target icon from Flaticon"><img src="/img/step-aim.webp" alt="Aim icon" style="display:block;width:62px;height:62px;object-fit:contain"></a></span><h3>Aim</h3><p>Choose a target grade and study toward it.</p></div>
</div><p style="margin-top:12px;font-size:11px;color:var(--mut);text-align:center">Icons from <a href="https://www.flaticon.com/" target="_blank" rel="noopener" style="color:var(--mut)">Flaticon</a>.</p></div></section>

<div class="showbg"><span class="badge flower dr" style="width:70px;height:70px;left:5%;bottom:120px">1.25</span><span class="badge cloud dr" style="width:60px;height:60px;right:6%;bottom:170px;animation-delay:-3s">2.15</span><span class="badge sun dr" style="width:52px;height:52px;right:9%;top:70px;animation-delay:-2s">INC</span><span class="badge arch dr" style="width:48px;height:54px;left:8%;top:80px;animation-delay:-4s;font-size:13px">1.50</span><span class="sp" style="top:50px;left:30%">✦</span><span class="sp" style="top:260px;right:28%;animation-delay:-1s">✦</span><span class="sp" style="top:150px;left:5%;animation-delay:-2s;font-size:16px">✦</span>
<div class="float f3">Needs 1.25 on the finals ✓</div><div class="float f4">1.48 est. GWA</div>
<div class="shows">
<div class="ph2 side"><h3>Subjects</h3><div class="pills"><i class="on">All</i><i>Passing</i><i>In progress</i><i>INC</i></div><div class="g3"><div class="sc"><span class="badge flower" style="width:42px;height:42px;font-size:12px">1.75</span><b>DSA</b><small>CSIT 103 · 3 units</small><small class="nd">Needs 1.25 on the final</small></div><div class="sc"><span class="badge arch" style="width:38px;height:42px;font-size:12px">1.50</span><b>Information Management</b><small>CSIT 105 · 3 units</small></div><div class="sc"><span class="badge sun" style="width:42px;height:42px;font-size:12px">—</span><b>App Development</b><small>CSIT 108 · 3 units</small></div><div class="sc add">+ Add subject</div></div><div class="bn"><i></i><span>Subjects</span><i></i><i></i><i></i></div></div>
<div class="ph2 mid"><div class="top"><i class="back">←</i><span class="badge flower" style="width:26px;height:26px"></span><span class="badge arch" style="width:24px;height:26px"></span><span class="badge sun" style="width:26px;height:26px"></span></div><h3>DSA</h3><div class="pills"><i>CSIT 103</i><i>3 units</i></div><div class="aimc"><span class="badge flower" style="width:54px;height:54px;font-size:15px">1.25</span><div><b>Aiming for 1.50</b><small>Midterm is at 1.75. The final decides the rest.</small></div></div><div class="two"><div><small>Midterm · 45%</small><b>1.75</b></div><div class="dash"><small>Final · 55%</small><b style="color:var(--rust);font-size:13px">+ Add grade</b></div></div><small class="lab">Aim for</small><div class="chips" style="margin-top:6px"><i>1.00</i><i>1.25</i><i class="on">1.50</i><i>1.75</i><i>2.00</i></div><div class="need2"><small>Final-term grade you need</small><b>1.25</b><small>or better on the finals lands you at 1.48.</small></div><div class="bn"><i></i><span>Subjects</span><i></i><i></i><i></i></div></div>
<div class="ph2 side"><h3>Focus</h3><div class="seg"><i class="on">Pomodoro</i><i>Stopwatch</i></div><div class="arch tm">25:00</div><small class="rdy">Ready when you are</small><div class="btn" style="display:block;text-align:center;margin-top:12px">Start</div><div class="len"><span>Work length</span><b>25 min</b></div><div class="len"><span>Break length</span><b>5 min</b></div><div class="bn"><i></i><i></i><span>Focus</span><i></i><i></i></div></div>
</div></div>

<section class="sec" id="faq"><div class="w" style="padding:0"><span class="tag">FAQ</span><h2>Good to know.</h2><div class="faq">
<details open><summary>Is this my official GWA?</summary><p>No. It is a planning estimate. Your registrar has the official grade.</p></details>
<details><summary>What happens to INC and dropped subjects?</summary><p>They stay on their cards and are left out of your GWA.</p></details>
<details><summary>Do I need an account?</summary><p>No. Start as a guest and sync later.</p></details>
</div></div></section>

<section class="cta" id="get"><span class="badge flower dr" style="width:90px;height:90px;left:5%;top:20px"></span><span class="badge arch dr" style="width:70px;height:78px;right:7%;top:30px;animation-delay:-2s"></span><span class="badge cloud dr" style="width:64px;height:64px;left:12%;bottom:24px;animation-delay:-4s"></span><span class="badge sun dr" style="width:76px;height:76px;right:12%;bottom:20px;animation-delay:-1s"></span><h2>Aim higher.</h2><p>Free to start. Plan your semester in minutes.</p>
<div class="row"><a class="btn" href="#features">Explore features</a><a class="btn alt" href="#features">Learn more</a></div></section>
<footer class="ft"><div class="ft-top"><div class="ft-brand"><span class="logobox sm">Akadi</span><p>Plan your grades. Know your GWA.</p><small>A planning tool, not an official grade source.</small></div>
<div class="ft-cols"><div><h4>Product</h4><div class="fl"><a href="#features">Features</a><a href="#how">How it works</a><a href="#faq">FAQ</a></div></div>
<div><h4>Legal</h4><div class="fl"><NuxtLink v-for="l in COMPLIANCE_NAV_LINKS" :key="l.to" :to="l.to">{{ l.label }}</NuxtLink><button type="button" class="linkbtn" @click="openManageModal">Cookie settings</button></div></div></div></div>
<div class="ft-bot">© 2026 Akadi. All rights reserved.</div></footer>
</div>
</div>
</template>

<style scoped>
@font-face{font-family:"Bricolage Grotesque";src:url("/fonts/bricolage.woff2") format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:"Figtree";src:url("/fonts/figtree.woff2") format("woff2");font-weight:300 900;font-display:swap}

.ak{min-height:100vh;--bg:#fff4ef;--card:#fbe5dc;--ink:#231815;--mut:#6d5a52;--rust:var(--cf-color-accent,#a84a27);--teal:#006b5e;--mint:#c5f0e8;--white:#fff;--dk:#231815;--dkt:#fff4ef;--sun:#ffd96a;--sal:#ffb5a0;
box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media(prefers-color-scheme:dark){.ak:not([data-theme="light"]){color-scheme:dark;--bg:#1b1311;--card:#2e211d;--ink:#fff1ea;--mut:#c2aaa0;--rust:#e0805c;--teal:#2fb5a0;--mint:#0f3a35;--white:#3a2a25;--dk:#0f0a09;--dkt:#fff4ef}}
.ak[data-theme="dark"]{color-scheme:dark;--bg:#1b1311;--card:#2e211d;--ink:#fff1ea;--mut:#c2aaa0;--rust:#e0805c;--teal:#2fb5a0;--mint:#0f3a35;--white:#3a2a25;--dk:#0f0a09;--dkt:#fff4ef}
:global(html:has(.ak)){scroll-behavior:smooth}
*{box-sizing:border-box;margin:0}
.ak{background:var(--bg);color:var(--ink);font:400 17px/1.5 Figtree,system-ui,sans-serif}
h1,h2,h3,.logo{font-family:"Bricolage Grotesque",Figtree,sans-serif;font-weight:800;letter-spacing:-.03em;line-height:1}
.w{max-width:1120px;margin:0 auto;padding:0 20px}
nav{display:flex;align-items:center;justify-content:space-between;padding:20px 0}
.logo{font-size:30px;color:var(--rust)}
.logobox{display:inline-grid;place-items:center;width:132px;height:44px;border:2px dashed var(--rust);border-radius:12px;color:var(--rust);font:700 12px Figtree,sans-serif;letter-spacing:.12em}
.logobox.sm{width:104px;height:34px;font-size:10px}
.tg{margin-left:20px;width:42px;height:42px;border:0;border-radius:50%;background:var(--card);color:var(--ink);font-size:19px;cursor:pointer;vertical-align:middle;line-height:1}
.tg:hover{outline:2px solid var(--rust)}
nav a{color:var(--ink);text-decoration:none;font-weight:500;margin-left:24px}
nav .btn{margin-left:24px}
.btn{display:inline-block;background:var(--rust);color:#fff!important;padding:13px 24px;border-radius:99px;font-weight:700;text-decoration:none}
.btn.alt{background:var(--card);color:var(--ink)!important}
.btn.dk{background:var(--dk);color:var(--dkt)!important}
.hero{display:grid;grid-template-columns:1.1fr 1fr;gap:32px;align-items:center;padding:36px 0 70px}
.hero h1{font-size:clamp(46px,7vw,84px)}
.hero h1 em{font-style:normal;color:var(--teal)}
.hero p{margin:22px 0 28px;color:var(--mut);font-size:19px;max-width:30em}
.row{display:flex;gap:12px;flex-wrap:wrap}
.stage{position:relative;background:var(--mint);border-radius:40px;min-height:560px;display:flex;justify-content:center;align-items:flex-end;overflow:hidden}
.phone{width:290px;background:var(--bg);border:9px solid #231815;border-bottom:0;border-radius:40px 40px 0 0;padding:18px 14px;height:500px;overflow:hidden}
.phone h3{font-size:25px;margin:8px 0 10px}
.gwa{background:#231815;color:#fff4ef;border-radius:20px;padding:16px}
.gwa small{opacity:.75;font-size:12px}.gwa b{display:block;font:800 44px "Bricolage Grotesque";letter-spacing:-.03em}
.bar{height:6px;background:#4a3a35;border-radius:9px;margin-top:6px}.bar i{display:block;height:100%;width:62%;background:#ff9e82;border-radius:9px}
.mini{background:var(--card);border-radius:16px;padding:12px;margin-top:10px;font-size:13px;display:flex;gap:10px;align-items:center}
.mini b{display:block;font-size:14px}.mini span{color:var(--rust);font-weight:700}
.badge{position:relative;display:inline-grid;place-items:center;width:44px;height:44px;flex:none;color:#fff;font:800 15px "Bricolage Grotesque"}
.badge>*{position:relative;z-index:2}
.flower::before,.flower::after{content:"";position:absolute;inset:3px;background:var(--rust);border-radius:30%}
.flower::after{transform:rotate(45deg)}
.arch{background:var(--teal);border-radius:50% 50% 12px 12px/60% 60% 12px 12px}
.sun{color:#231815}.sun::before,.sun::after{content:"";position:absolute;inset:3px;background:var(--sun);border-radius:30%}.sun::after{transform:rotate(45deg)}
.cloud{background:var(--sal);border-radius:46% 54% 50% 50%;color:#231815}
.float{position:absolute;background:var(--white);border-radius:20px;padding:12px 16px;font-size:14px;font-weight:700;box-shadow:0 10px 30px #0002}
.f1{top:34px;left:20px}.f2{top:130px;right:18px;background:var(--rust);color:#fff}
.logos{background:var(--card);border-radius:28px;padding:22px 28px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;color:var(--mut);font-weight:700}
.sec{padding:90px 0 0}
.tag{display:inline-block;border:1.5px solid var(--ink);border-radius:99px;padding:3px 14px;font-size:13px;font-weight:700;margin-bottom:16px}
h2{font-size:clamp(34px,5vw,56px);max-width:14em}
.sec>.w>p{color:var(--mut);margin-top:14px;max-width:34em}
.bento{display:grid;grid-template-columns:repeat(6,1fr);gap:16px;margin-top:40px}
.c{background:var(--card);border-radius:32px;padding:28px;grid-column:span 2;overflow:hidden}
.c.big{grid-column:span 3}
.c.teal{background:var(--teal);color:#fff}.c.teal p{color:#d6f4ee}
.c.mint{background:var(--mint)}
.c h3{font-size:28px;margin-bottom:10px}.c p{color:var(--mut);font-size:16px}
.need{display:flex;gap:14px;align-items:center;background:var(--mint);border-radius:24px;padding:14px;margin-top:20px}
.need .arch{width:64px;height:70px;color:#fff;display:grid;place-items:center;text-align:center;font:800 24px "Bricolage Grotesque";line-height:1;flex:none}
.need .arch small{display:block;font:700 10px Figtree}
.need b{display:block;font-size:17px}.need span{font-size:13px;color:var(--mut)}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}
.chips i{font-style:normal;background:var(--white);border-radius:12px;padding:8px 12px;font-weight:700;font-size:14px}
.chips i.on{background:var(--teal);color:#fff}
.timer{margin:18px auto 0;width:150px;height:150px;border-radius:50%;background:#fff3;display:grid;place-items:center;font:800 38px "Bricolage Grotesque"}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:40px}
.st{border-top:2px solid var(--ink);padding-top:18px}
.st b{font:800 56px "Bricolage Grotesque";color:var(--rust)}
.st h3{font-size:24px;margin:6px 0 8px}.st p{color:var(--mut)}
.faq{margin-top:36px;max-width:780px}
details{border-top:1.5px solid var(--card);padding:20px 0}
summary{cursor:pointer;font:700 20px Figtree;list-style:none;display:flex;justify-content:space-between}
summary::after{content:"+";color:var(--rust);font-size:26px;line-height:1}
details[open] summary::after{content:"–"}
details p{color:var(--mut);margin-top:10px}
.cta{margin-top:90px;background:var(--dk);color:var(--dkt);border-radius:40px;padding:64px 32px;text-align:center}
.cta h2{margin:0 auto 14px;max-width:11em;color:var(--dkt)}.cta p{color:#c9b5ab;margin-bottom:26px}
.cta .row{justify-content:center}
footer{padding:36px 0 50px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;color:var(--mut);font-size:14px}
@keyframes bob{50%{transform:translateY(-14px) rotate(3deg)}}
@keyframes morph{50%{border-radius:60% 40% 35% 65%/55% 60% 40% 45%;transform:rotate(25deg) scale(1.08)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes marq{to{transform:translateX(-50%)}}
@keyframes shine{to{background-position:200% 0}}
@keyframes up{from{opacity:0;transform:translateY(24px)}}
@keyframes grow{from{width:0}}
@keyframes tw{50%{opacity:.15;transform:scale(.5) rotate(40deg)}}
.stage::before{content:"";position:absolute;width:430px;height:430px;left:50%;margin-left:-215px;top:50px;background:var(--sal);opacity:.6;border-radius:42% 58% 63% 37%/45% 40% 60% 55%;animation:morph 9s ease-in-out infinite}
.phone{position:relative;z-index:2;animation:up .9s both}
.float{z-index:4;animation:bob 5s ease-in-out infinite}.f2{animation-delay:-2s}
.hero h1 em.sq{background:linear-gradient(90deg,var(--teal),var(--rust),var(--teal));background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 5s linear infinite}
.dr{position:absolute;z-index:3;animation:bob 6s ease-in-out infinite}
.dr.flower::before,.dr.flower::after,.dr.sun::before,.dr.sun::after{animation:spin 18s linear infinite;animation-direction:alternate}
.sp{position:absolute;z-index:3;color:var(--rust);font-size:22px;animation:tw 2.6s ease-in-out infinite}
.bar i{animation:grow 1.6s .4s cubic-bezier(.2,.8,.2,1) both}
.phone .mini:nth-of-type(2){animation:up .6s .9s both}.phone .mini:nth-of-type(3){animation:up .6s 1.2s both}
.mq{overflow:hidden;background:var(--card);border-radius:99px;padding:18px 0}
.mq div{display:flex;gap:44px;width:max-content;animation:marq 26s linear infinite}
.mq:hover div{animation-play-state:paused}
.mq span{font:700 17px Figtree;white-space:nowrap}.mq span::before{content:"✿";color:var(--rust);margin-right:12px}
.timer{position:relative}.timer::before{content:"";position:absolute;inset:-12px;border-radius:50%;border:3px dashed #fff9;animation:spin 14s linear infinite}
.timer::after{content:"";position:absolute;inset:-12px;border-radius:50%;border:5px solid transparent;border-top-color:var(--sun);animation:spin 3s linear infinite}
.rv{opacity:0;transform:translateY(32px);transition:opacity .7s,transform .7s cubic-bezier(.2,.8,.2,1)}
.rv.in{opacity:1;transform:none}
.c.in{transition:opacity .7s,transform .3s,box-shadow .3s}
.c.in:hover{transform:translateY(-8px) rotate(-.8deg);box-shadow:0 18px 40px #a84a2722}
.st b{display:inline-block;transition:transform .3s}.st:hover b{transform:scale(1.15) rotate(-6deg)}
.btn{transition:transform .2s,box-shadow .2s}.btn:hover{transform:translateY(-3px) scale(1.04);box-shadow:0 10px 22px #a84a2744}
summary:hover{color:var(--rust)}
details[open] p{animation:up .4s both}
.cta{position:relative;overflow:hidden}.cta h2,.cta p,.cta .row{position:relative;z-index:2}
@keyframes dash{to{stroke-dashoffset:0}}
.ln{stroke-dasharray:420;stroke-dashoffset:420;animation:dash 2.2s .4s forwards}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
.g2 .m{background:var(--white);border-radius:20px;padding:16px 0;display:grid;place-items:center;transition:transform .3s}.g2 .m:hover{transform:scale(1.08) rotate(-4deg)}
.g2 .m::after{content:"";width:55%;height:6px;border-radius:9px;background:var(--mut);opacity:.3;margin-top:10px}
.wk{display:flex;align-items:flex-end;gap:8px;height:130px;margin-top:18px}
.wk i{flex:1;background:var(--sal);border-radius:10px 10px 4px 4px;animation:up 1s both}.wk i.t{background:var(--rust)}
.st{border:0;text-align:center}.st .badge{margin-bottom:14px;transition:transform .4s}.st:hover .badge{transform:rotate(12deg) scale(1.1)}
.st h3{font-size:34px}
.showbg{background:var(--mint);border-radius:44px;padding:56px 20px 0;margin-top:90px;overflow:hidden}
.shows{display:flex;justify-content:center;align-items:flex-end;gap:22px}
.ph2{width:240px;height:400px;background:var(--bg);border:8px solid #231815;border-bottom:0;border-radius:36px 36px 0 0;padding:16px 12px;overflow:hidden}
.ph2.mid{height:470px;transform:translateY(0)}.ph2.side:nth-child(1){transform:rotate(-4deg)}.ph2.side:nth-child(3){transform:rotate(4deg)}
.ph2 h3{font-size:26px;margin:6px 0 12px}
.ph2 .need{margin-top:0}
.ring{width:150px;height:150px;border-radius:50%;background:var(--teal);color:#fff;display:grid;place-items:center;font:800 34px "Bricolage Grotesque";margin:30px auto 0;box-shadow:0 0 0 10px var(--mint)}
.cta h2{margin-bottom:28px}
@media(max-width:820px){.ph2.side{display:none}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.rv{opacity:1!important;transform:none!important}}
@media(max-width:820px){.hero,.steps{grid-template-columns:1fr}.c,.c.big{grid-column:span 6}nav a:not(.btn){display:none}.stage{min-height:520px}}

.plan-peek{display:grid;grid-template-columns:.8fr 1.2fr;gap:24px;align-items:center;margin-top:38px;padding:26px;background:var(--card);border-radius:30px;position:relative;overflow:hidden}
.plan-copy h3{font:800 clamp(25px,3vw,36px)/1.05 "Bricolage Grotesque";letter-spacing:-.03em;margin:8px 0}
.plan-copy p{color:var(--mut);font-size:14px;max-width:24em}
.plan-ui{background:var(--bg);border:2px solid #fff;border-radius:22px;padding:18px;box-shadow:0 14px 34px #23181512;transition:transform .3s}
.plan-ui:hover{transform:translateY(-5px) rotate(.5deg)}
.plan-head{display:flex;justify-content:space-between;gap:10px;align-items:center;font-size:14px}
.plan-head span{font-size:11px;color:var(--mut)}
.plan-ui .need{margin:13px 0}
.plan-ui .need .arch{display:flex;flex-direction:column;justify-content:center;align-items:center}
.plan-ui .need .arch span{font:800 24px "Bricolage Grotesque"}
.grade-options{margin-top:12px}
.grade-options button{border:0;cursor:pointer;font:700 13px Figtree, sans-serif;transition:transform .2s,background .2s}
.grade-options button:hover{transform:translateY(-3px) rotate(-3deg)}
.grade-options button.on{background:var(--teal);color:#fff}
.plan-foot{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:12px;font-size:11px;color:var(--mut)}
.plan-foot b{color:var(--ink);margin-right:10px}
.c{transition:transform .28s,box-shadow .28s}
.c:hover{transform:translateY(-7px) rotate(-.5deg);box-shadow:0 18px 38px #a84a2720}
.badge{transition:transform .3s}
.c:hover .badge{transform:rotate(-8deg) scale(1.06)}
@media(max-width:820px){.plan-peek{grid-template-columns:1fr}.plan-ui{padding:14px}}


.tg{width:auto;min-width:62px;padding:0 13px;border-radius:99px;font:700 12px Figtree,sans-serif}
.streak-note{font:800 13px "Bricolage Grotesque";color:var(--rust);margin-top:12px}
.st .badge{margin-bottom:0}
/* Richer Tasks & Calendar and Profile feature cards */
.feature-topline{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.mini-label{font-size:10px;letter-spacing:.12em;font-weight:900;color:var(--mut);opacity:.8}
.task-count{font-size:10px;font-weight:900;background:var(--white);padding:7px 10px;border-radius:99px;color:var(--rust)}
.calendar-panel{margin-top:15px;background:var(--white);border-radius:20px;padding:15px 14px 12px;box-shadow:0 8px 22px #4220150b}
.cal-head{display:flex;justify-content:space-between;align-items:center;font-size:13px;margin-bottom:12px}
.cal-head b{font-size:14px}
.cal-arrows{font-size:20px;color:var(--mut);letter-spacing:2px}
.cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;text-align:center}
.cal-grid span{height:27px;display:grid;place-items:center;border-radius:9px;font-size:11px;font-weight:800;color:var(--ink)}
.cal-grid span:nth-child(-n+7){height:20px;font-size:9px;color:var(--mut);font-weight:900}
.cal-grid span.muted-day{color:#c6b9b0}
.cal-grid span.event{background:#f6d9c9;color:#8d4528;position:relative}
.cal-grid span.event:after{content:"";position:absolute;width:4px;height:4px;border-radius:50%;background:var(--rust);bottom:2px}
.cal-grid span.today{background:var(--teal);color:white;box-shadow:0 3px 8px #08796d35}
.calendar-legend{display:flex;gap:14px;margin-top:12px;padding-top:10px;border-top:1px solid #eee2da}
.calendar-legend span{display:flex;align-items:center;gap:5px;font-size:9px;color:var(--mut);font-weight:800}
.dot{width:7px;height:7px;border-radius:50%;display:inline-block}
.dot.exam{background:var(--rust)}.dot.task{background:#e8b9a1}.dot.today-dot{background:var(--teal)}
.upcoming-list{display:grid;gap:7px;margin-top:12px}
.upcoming-row{display:flex;align-items:center;gap:9px;background:#fff9f5;border-radius:13px;padding:8px}
.date-tile{width:34px;height:37px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--peach);border-radius:9px;flex:none}
.date-tile b{font:900 15px "Bricolage Grotesque";line-height:1}
.date-tile small{font-size:8px;font-weight:900;color:var(--mut)}
.upcoming-info{display:grid;gap:2px;min-width:0;flex:1}
.upcoming-info b{font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.upcoming-info small{font-size:9px;color:var(--mut);font-weight:700}
.event-tag{font-size:8px;font-weight:900;padding:5px 7px;border-radius:99px;background:#f8e1d5;color:#965034}
.event-tag.task{background:var(--mint);color:#08796d}
.profile-card{background:var(--card);position:relative}
.sync-state{display:flex;align-items:center;gap:5px;font-size:10px;color:var(--teal);font-weight:900;background:var(--mint);border-radius:99px;padding:6px 9px}
.sync-state i{width:6px;height:6px;border-radius:50%;background:var(--teal);display:inline-block}
.profile-hero{display:flex;align-items:center;gap:11px;background:var(--white);border-radius:18px;padding:13px;margin-top:17px}
.profile-avatar{width:48px;height:48px;display:grid;place-items:center;border-radius:16px 16px 16px 5px;background:var(--teal);color:white;font:900 24px "Bricolage Grotesque";box-shadow:4px 4px 0 var(--mint)}
.profile-name{display:grid;gap:3px;flex:1}
.profile-name b{font-size:14px}
.profile-name small{font-size:10px;color:var(--mut);font-weight:700}
.profile-edit{font-size:10px;font-weight:900;color:var(--rust);background:var(--peach);padding:6px 9px;border-radius:99px}
.profile-stats{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px}
.profile-stats>div{background:var(--mint);border-radius:14px;padding:11px}
.profile-stats small,.profile-stats span{display:block;font-size:9px;color:var(--mut);font-weight:800}
.profile-stats b{display:block;font:900 19px "Bricolage Grotesque";margin:3px 0 1px}
.profile-progress{margin-top:13px}
.profile-progress>div{display:flex;justify-content:space-between;font-size:10px;font-weight:900;margin-bottom:6px}
.profile-progress>div b{color:var(--teal)}
.profile-progress>i{height:7px;display:block;background:var(--peach);border-radius:99px;overflow:hidden}
.profile-progress>i span{height:100%;width:43%;display:block;background:var(--teal);border-radius:99px}
.profile-settings{margin-top:12px;background:var(--white);border-radius:15px;padding:3px 12px}
.profile-settings>div{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #f0e5de;font-size:10px;font-weight:800}
.profile-settings>div:last-child{border-bottom:0}
.profile-settings>div>span{color:var(--mut)}
.profile-settings b{display:flex;align-items:center;gap:7px;font-size:10px}
.toggle-on{width:25px;height:14px;border-radius:99px;background:var(--teal);display:inline-block;position:relative}
.toggle-on:after{content:"";position:absolute;width:10px;height:10px;right:2px;top:2px;background:#fff;border-radius:50%}
.setting-arrow{font-size:17px;color:var(--rust);line-height:10px}
.task-card,.profile-card{transition:transform .28s,box-shadow .28s}
.task-card:hover,.profile-card:hover{transform:translateY(-7px) rotate(-.35deg);box-shadow:0 18px 38px #a84a2720}
@media(max-width:820px){.calendar-panel{padding:12px}.cal-grid{gap:3px}.cal-grid span{height:25px}.upcoming-info b{font-size:9px}}
@media(max-width:560px){.ft-top{align-items:flex-start;flex-wrap:nowrap}.ft-cols{grid-template-columns:repeat(3,max-content);gap:clamp(10px,3vw,20px);flex-wrap:nowrap}}


/* Alignment pass: balanced feature grid and consistent card rhythm */
.bento{
  grid-template-columns:repeat(12,minmax(0,1fr));
  align-items:stretch;
}
.bento>.c{grid-column:span 4;min-width:0;height:100%}
.bento>.c.big{grid-column:span 6}
.bento>.c:nth-child(6){grid-column:3 / span 4}
.bento>.c:nth-child(7){grid-column:7 / span 4}
.bento>.c h3{line-height:1.08;margin:0 0 9px}
.bento>.c p{line-height:1.45;min-height:2.9em;margin:0}
.task-card,.profile-card{display:flex;flex-direction:column}
.task-card .calendar-panel,.profile-card .profile-hero{flex:none}
.task-card .upcoming-list,.profile-card .profile-settings{margin-top:auto;padding-top:12px}
.calendar-panel .cal-grid{grid-template-columns:repeat(7,minmax(0,1fr))}
.calendar-panel .cal-grid span{min-width:0}
.profile-settings>div{min-height:36px}
.plan-peek,.plan-ui{min-width:0}
@media(max-width:820px){
 .bento{grid-template-columns:repeat(2,minmax(0,1fr))}
 .bento>.c,.bento>.c.big{grid-column:span 1}
 .bento>.c:nth-child(6){grid-column:1}
 .bento>.c:nth-child(7){grid-column:2}
 .bento>.c p{min-height:0}
}
@media(max-width:560px){
 .bento{grid-template-columns:1fr}
 .bento>.c,.bento>.c.big,.bento>.c:nth-child(6),.bento>.c:nth-child(7){grid-column:1}
 .bento>.c{padding:22px;border-radius:26px}
 .task-card .calendar-panel{padding:12px 10px}
 .upcoming-row{gap:7px}
 .upcoming-info b{white-space:normal}
}

/* v5 */
.tg{margin-left:20px;width:40px;min-width:0;height:40px;padding:0;border:0;border-radius:50%;background:none;color:var(--ink);display:inline-grid;place-items:center;cursor:pointer;vertical-align:middle;transition:color .2s}
.tg:hover{outline:0;color:var(--rust);background:none}
.badge{isolation:isolate}
.flower::before,.flower::after,.sun::before,.sun::after{z-index:-1}
.need .arch{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;width:76px;height:84px;font-size:22px}
.sr{display:grid;grid-template-columns:1fr auto;gap:6px 12px;margin-top:14px;font-size:14px;align-items:center}
.sr.first{margin-top:20px}.sr span{color:var(--mut)}.sr b{font:800 16px "Bricolage Grotesque"}
.sr .pb{grid-column:1/-1;height:7px;background:var(--white);border-radius:9px}.sr .pb i{display:block;height:100%;background:var(--teal);border-radius:9px}
.ft{display:block;margin-top:70px;padding:48px 0 36px;border-top:1.5px solid var(--card)}
.ft-top{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:nowrap}
.ft-top p{margin-top:12px;max-width:18em}
.ft-cols{display:grid;grid-template-columns:repeat(3,max-content);align-items:start;gap:28px;flex-wrap:nowrap;justify-content:start}
.ft-cols>div{display:flex;flex-direction:column;gap:10px;min-width:0}
.ft-cols h4{font:800 15px "Bricolage Grotesque";color:var(--ink);margin-bottom:2px}
.ft a{color:var(--mut);text-decoration:none}.ft a:hover{color:var(--rust)}
.ft-bot{margin-top:36px;padding-top:20px;border-top:1.5px solid var(--card);font-size:13px}
.doc{display:none;margin-top:70px;background:var(--card);border-radius:32px;padding:36px}
.doc:target{display:block}
.doc h2{font-size:clamp(28px,4vw,40px);margin-bottom:14px}.doc h3{font-size:18px;margin:20px 0 6px}
.doc p{color:var(--mut);max-width:44em;margin-top:6px}
.doc .x{display:inline-block;margin-top:22px;color:var(--rust);font-weight:700;text-decoration:none}
/* Footer layout: compact horizontal navigation */
.ft{
  margin-top:36px;
  padding:28px 0 20px;
}
.ft-top{
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  text-align:center;
  gap:22px;
}
.ft-top p{margin-top:8px}
.ft-cols{
  display:grid;
  grid-template-columns:repeat(3,max-content);
  align-items:start;
  justify-content:center;
  gap:clamp(24px,5vw,56px);
  text-align:center;
}
.ft-cols>div{
  display:flex;
  flex-direction:column;
  gap:7px;
}
.ft-cols h4{margin-bottom:1px}
.ft-bot{
  margin-top:22px;
  padding-top:14px;
  text-align:center;
}
@media(max-width:560px){
  .ft{margin-top:28px;padding:22px 0 16px}
  .ft-top{
    gap:18px;
  }
  .ft-cols{
    grid-template-columns:repeat(3,minmax(0,1fr));
    gap:clamp(10px,3vw,20px);
  }
  .ft-cols>div{min-width:0;gap:6px}
  .ft-cols h4{font-size:14px}
  .ft-cols a{font-size:12px;overflow-wrap:anywhere}
  .ft-bot{margin-top:18px;padding-top:12px}
}

/* v6: streak fire + calendar pills */
.fire{display:flex;align-items:flex-end;gap:12px;margin-top:14px}
.fw{position:relative;width:44px;height:58px;display:block}
.fw::before{content:"";position:absolute;left:-14px;right:-14px;bottom:-8px;height:46px;background:radial-gradient(closest-side,#ff7a2a55,transparent);border-radius:50%}
.flame{position:relative;width:44px;height:58px;display:block;overflow:visible;transform-origin:50% 100%;animation:flick 1.1s ease-in-out infinite!important;filter:drop-shadow(0 0 9px #ff7a2a99)}
.flame .in{transform-box:fill-box;transform-origin:50% 100%;animation:flick .8s ease-in-out infinite reverse!important}
.em{position:absolute;bottom:34px;width:4px;height:4px;border-radius:50%;background:#ffb02e;opacity:0;animation:ember 2.4s ease-out infinite!important}
@keyframes flick{0%,100%{transform:scale(1,1) rotate(-1.5deg)}25%{transform:scale(1.05,1.1) rotate(2deg)}50%{transform:scale(.96,1.03) rotate(-2deg)}75%{transform:scale(1.04,1.07) rotate(1.5deg)}}
@keyframes ember{0%{opacity:0;transform:translate(0,0) scale(1)}15%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-52px) scale(.3)}}
.sn{display:flex;flex-direction:column;line-height:1}
.sn b{font:800 38px "Bricolage Grotesque";color:#ff6a1a;text-shadow:0 0 14px #ff7a2a55}
.sn span{font-size:12px;font-weight:700;color:var(--mut);margin-top:2px}
.wk i,.wk i.t{background:linear-gradient(to top,#d8330c,#ff8a1f 60%,#ffd25a);box-shadow:0 0 14px #ff7a2a55}
.upcoming-row{background:var(--white)}
.date-tile{background:var(--card)}
.upcoming-info b{color:var(--ink)}
.event-tag{font-size:10px;padding:6px 11px;background:#a84a27;color:#fff}
.event-tag.task{background:#006b5e;color:#fff}

/* v7: how-it-works, app previews, footer */
.showbg{position:relative;isolation:isolate;padding-top:70px}
.showbg::before{content:"";position:absolute;width:560px;height:560px;left:50%;margin-left:-280px;top:30px;background:var(--sal);opacity:.55;border-radius:42% 58% 63% 37%/45% 40% 60% 55%;animation:morph 9s ease-in-out infinite;z-index:0}
.shows{position:relative;z-index:2;gap:26px}
.showbg .f3{top:40px;left:7%}.showbg .f4{top:120px;right:8%;background:var(--rust);color:#fff;animation-delay:-2s}
.ph2{position:relative;width:250px;height:430px;font-size:11px;padding:18px 12px 0}
.ph2.mid{width:270px;height:500px}
.ph2 small{display:block;font-size:10px;color:var(--mut)}
.ph2 .top{display:flex;gap:6px;align-items:center}.ph2 .back{font-style:normal;width:24px;height:24px;border-radius:50%;background:var(--card);display:grid;place-items:center;margin-right:auto}
.pills{display:flex;gap:5px;flex-wrap:wrap;margin:6px 0 10px}.pills i{font-style:normal;font-weight:700;font-size:9px;background:var(--card);padding:4px 9px;border-radius:99px}.pills i.on{background:var(--dk);color:var(--dkt)}
.g3{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.sc{background:var(--card);border-radius:16px;padding:10px;display:grid;gap:3px;align-content:start;min-height:112px}.sc b{font-size:11px;line-height:1.15}.sc .nd{color:var(--rust);font-weight:700}
.sc.add{display:grid;place-items:center;background:transparent;border:1.5px dashed var(--mut);font-weight:700;color:var(--mut);text-align:center}
.aimc{display:flex;gap:10px;align-items:center;background:var(--sal);color:#231815;border-radius:18px;padding:10px;margin-top:6px}.aimc b{display:block;font-size:13px}.aimc small{color:#4a3a35}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.two>div{background:var(--card);border-radius:14px;padding:9px}.two b{display:block;font:800 20px "Bricolage Grotesque"}.two .dash{background:transparent;border:1.5px dashed var(--mut)}
.lab{margin-top:10px;font-weight:800}
.need2{background:var(--teal);color:#fff;border-radius:18px;padding:12px;margin-top:10px}.need2 small{color:#d6f4ee}.need2 b{display:block;font:800 36px/1 "Bricolage Grotesque";margin:4px 0}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 14px}.seg i{font-style:normal;text-align:center;font-weight:700;padding:8px;border-radius:99px;background:var(--card)}.seg i.on{background:var(--dk);color:var(--dkt)}
.ph2 .tm{width:140px;height:158px;margin:0 auto;display:grid;place-items:center;font:800 32px "Bricolage Grotesque";color:#fff;background:var(--teal)}
.rdy{text-align:center;margin-top:10px}
.len{display:flex;justify-content:space-between;align-items:center;background:var(--card);border-radius:14px;padding:10px 12px;margin-top:8px;font-weight:700}.len b{font:800 12px Figtree}
.bn{position:absolute;left:10px;right:10px;bottom:12px;background:#231815;border-radius:99px;display:flex;justify-content:space-around;align-items:center;padding:8px}.bn i{width:14px;height:14px;border-radius:50%;background:#fff4ef55}.bn span{background:var(--rust);color:#fff;font-weight:700;font-size:10px;padding:6px 11px;border-radius:99px}
@media(max-width:820px){.showbg .f3,.showbg .f4{display:none}.ph2.mid{width:min(270px,86vw)}}
.ft-top{flex-direction:row;justify-content:space-between;align-items:flex-start;text-align:left;gap:32px;flex-wrap:wrap}
.ft-brand p{margin-top:14px;color:var(--ink);max-width:none}.ft-brand small{display:block;margin-top:4px;color:var(--mut);font-size:14px}
.ft-cols{display:flex;flex-direction:column;gap:16px;text-align:left;justify-content:flex-start}
.ft-cols>div{display:block}.ft-cols .fl{display:flex;flex-wrap:wrap;gap:6px 26px;margin-top:6px}
.ft-bot{text-align:left}

/* v8: flush phone bottoms + compact footer */
.shows{align-items:flex-end}
.ph2{margin-bottom:-38px;height:500px}
.ph2.mid{height:560px}
.ph2 .bn{bottom:52px}
.ph2 .tm{width:128px;height:144px;font-size:30px}
.ph2 .len{margin-top:6px;padding:8px 12px}

.ph2{height:535px}.ph2.mid{height:575px}
.ph2 .chips{gap:5px}.ph2 .chips i{padding:6px 8px;font-size:11px}
.flames{display:flex;gap:8px;margin-top:8px}
.flames span{flex:1;display:grid;place-items:center}
.flames .flame{width:28px;height:36px}
.fire{margin-top:12px}
.sn{flex-direction:row;align-items:baseline;gap:8px}
.flames{margin:14px 0 0}.wk{margin-top:6px}

.linkbtn{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-align:left}
</style>
