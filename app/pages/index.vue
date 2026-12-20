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

// Sample data for the target-GWA preview.
const needed: Record<string, string> = { '1.75': '1.50', '2.00': '1.75', '2.25': '2.00', '2.50': '2.25', '3.00': '2.75' }
const target = ref('2.25')

const root = ref<HTMLElement>()
const heroGwa = ref<HTMLElement>()
const { consent, initCookieConsent, openManageModal } = useCookieConsent()
const theme = ref<ThemePreference>()
const isDark = ref(false)

function toggleTheme() {
  const el = root.value
  if (el) {
    el.classList.add('theming')
    window.setTimeout(() => el.classList.remove('theming'), 650)
  }
  const nextTheme: ThemePreference = isDark.value ? 'light' : 'dark'
  isDark.value = !isDark.value
  theme.value = nextTheme
  saveThemePreference(nextTheme, consent.value?.preferences === true)
}

function onPreviewImageError(event: Event) {
  const image = event.currentTarget
  if (!(image instanceof HTMLImageElement)) {
    return
  }
  image.parentElement?.classList.add('empty')
  image.remove()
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
<nav><span class="logo"><img class="lg-light" src="/img/logo-light.png" alt="Akadi" width="720" height="282"><img class="lg-dark" src="/img/logo-dark.png" alt="" width="720" height="282" aria-hidden="true"></span><div><a href="#features">Features</a><a href="#how">How it works</a><a href="#faq">FAQ</a><button class="tg" id="tg" @click="toggleTheme" type="button" aria-label="Switch between light and dark mode" title="Switch light/dark"><svg v-if="isDark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button><a class="btn" href="#features">Explore features</a></div></nav>

<section class="hero">
<div>
<h1>Know your GWA <em class="sq">before</em> the grades drop.</h1>
<p>Track your subjects, see your estimated GWA, and know exactly what you need on the final.</p>
<div class="row"><a class="btn" href="#features">Explore features</a><a class="btn alt" href="#features">See Features</a></div>
</div>
<div class="stage">
<div class="float f1">1.50 est. GWA</div>
<span class="badge flower dr" style="width:64px;height:64px;left:-6px;bottom:90px;animation-delay:-1s">1.25</span>
<span class="badge cloud dr" style="width:58px;height:58px;right:14px;bottom:130px;animation-delay:-3s">2.00</span>
<span class="badge sun dr" style="width:50px;height:50px;right:30px;top:210px;animation-delay:-2s">INC</span>
<span class="sp" style="top:90px;left:150px">✦</span><span class="sp" style="top:300px;right:60px;animation-delay:-1s">✦</span><span class="sp" style="top:200px;left:26px;animation-delay:-2s;font-size:16px">✦</span>
<div class="phone">
  <img src="/img/home.jpg" alt="Akadi Home screen" @error="onPreviewImageError">
<div class="gwa"><small>Estimated GWA · 6 of 14 units counted</small><b ref="heroGwa">1.88</b><div class="bar"><i></i></div></div>
<div class="mini"><span class="badge arch" style="width:38px;height:42px;font-size:13px">2.50</span><div><b>Calculus II</b>Needs 2.00 to reach 2.25</div></div>
<div class="mini"><span class="badge sun" style="width:38px;height:38px;font-size:11px">INC</span><div><b>Physics for Engineers</b>Pending · not in GWA</div></div>
</div>
</div>
</section>

<div class="mq"><div><span>Built for Philippine grading</span><span>1.00 to 5.00 scale</span><span>Midterm &amp; final weights</span><span>INC · DRP · Passing</span><span>Pomodoro focus timer</span><span>Know what you need on the final</span><span>Built for Philippine grading</span><span>1.00 to 5.00 scale</span><span>Midterm &amp; final weights</span><span>INC · DRP · Passing</span><span>Pomodoro focus timer</span><span>Know what you need on the final</span></div></div>

<section class="sec" id="features"><div class="w" style="padding:0"><span class="tag">Features</span><h2>Everything your semester needs.</h2><div class="bento">
<div class="c big mint"><h3>Track your scores</h3><p>Log quizzes, lab exercises, and term exams. See where every subject stands.</p>
<div class="ts-list"><div class="ts-row"><span class="badge flower" style="width:56px;height:56px">1.60</span><div class="ts-t"><b>Data Structures</b><small>3 units · 4 scores</small><em>Quiz 91% logged</em></div><span class="ts-go" aria-hidden="true">›</span></div><div class="ts-row"><span class="badge arch" style="width:56px;height:56px">1.75</span><div class="ts-t"><b>Calculus II</b><small>3 units · midterm</small><em>Midterm 82% logged</em></div><span class="ts-go" aria-hidden="true">›</span></div><div class="ts-row"><span class="badge cloud" style="width:56px;height:56px">2.15</span><div class="ts-t"><b>Purposive Communication</b><small>3 units · 2 scores</small><em>Needs 1 more score</em></div><span class="ts-go" aria-hidden="true">›</span></div></div></div>
<div class="c big"><h3>Aim for a GWA</h3><p>Set the GWA you want. See the grades you need to get there.</p>
<div class="need"><div class="arch">{{ needed[target] }}<small>NEED</small></div><div><b>Aiming for {{ target }}</b><span>Now at 1.88 estimated GWA</span></div></div>
<div class="chips" role="group" aria-label="Target GWA"><i role="button" tabindex="0" :class="{ on: target === '1.75' }" :aria-pressed="target === '1.75'" @click="target = '1.75'" @keydown.enter="target = '1.75'" @keydown.space.prevent="target = '1.75'">1.75</i><i role="button" tabindex="0" :class="{ on: target === '2.00' }" :aria-pressed="target === '2.00'" @click="target = '2.00'" @keydown.enter="target = '2.00'" @keydown.space.prevent="target = '2.00'">2.00</i><i role="button" tabindex="0" :class="{ on: target === '2.25' }" :aria-pressed="target === '2.25'" @click="target = '2.25'" @keydown.enter="target = '2.25'" @keydown.space.prevent="target = '2.25'">2.25</i><i role="button" tabindex="0" :class="{ on: target === '2.50' }" :aria-pressed="target === '2.50'" @click="target = '2.50'" @keydown.enter="target = '2.50'" @keydown.space.prevent="target = '2.50'">2.50</i><i role="button" tabindex="0" :class="{ on: target === '3.00' }" :aria-pressed="target === '3.00'" @click="target = '3.00'" @keydown.enter="target = '3.00'" @keydown.space.prevent="target = '3.00'">3.00</i></div>
<div class="gwa" style="margin-top:18px"><small>Estimated GWA</small><b>1.88</b><div class="bar"><i></i></div></div></div>
<div class="c"><h3>Subjects</h3><p>Passing, in progress, INC or dropped, at a glance.</p><div class="g2"><div class="m"><span class="badge flower" style="width:62px;height:62px">1.60</span></div><div class="m"><span class="badge arch" style="width:56px;height:62px">2.50</span></div><div class="m"><span class="badge cloud" style="width:62px;height:62px">2.15</span></div><div class="m"><span class="badge sun" style="width:62px;height:62px">INC</span></div></div></div>
<div class="c teal"><h3>Focus</h3><p>Pomodoro and stopwatch, tied to each subject.</p><div class="timer">25:00</div></div>
<div class="c streak-card"><h3>Streak</h3><p>See how much you study each day.</p><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="fgA" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d8330c"/><stop offset=".55" stop-color="#ff7a1a"/><stop offset="1" stop-color="#ffb02e"/></linearGradient></defs></svg><div class="streak-top"><span class="fw"><svg class="flame" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 2C22 14 36 20 36 34C36 44 29 50 20 50C11 50 4 44 4 34C4 26 9 22 12 16C13 22 16 24 17 24C16 16 17 8 20 2Z" fill="url(#fgA)"/><path class="in" d="M20 24C22 30 28 33 28 39C28 45 24 48 20 48C16 48 12 45 12 39C12 33 17 30 20 24Z" fill="#ffe27a"/></svg></span><div class="sn"><b>5</b><span>day streak</span></div></div><div class="wk" role="img" aria-label="Study activity over five days"><i style="height:62%"></i><i style="height:100%"></i><i style="height:80%"></i><i style="height:40%"></i><i style="height:56%"></i></div></div>
<div class="c mint task-card">
 <h3>Tasks & calendar</h3><p>Deadlines, quizzes and exams — all in one place.</p>
 <div class="calendar-panel">
  <div class="cal-head"><b>October 2026</b><span class="cal-arrows">‹ &nbsp; ›</span></div>
  <div class="cal-grid"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span><span class="muted-day">28</span><span class="muted-day">29</span><span class="muted-day">30</span><span>1</span><span>2</span><span class="event">3</span><span>4</span><span>5</span><span>6</span><span class="event">7</span><span>8</span><span class="today">9</span><span>10</span><span>11</span><span>12</span><span class="event">13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span></div>
  <div class="calendar-legend"><span><i class="dot exam"></i>Exam</span><span><i class="dot task"></i>Task</span><span><i class="dot today-dot"></i>Today</span></div>
 </div>
 <div class="upcoming-list">
  <div class="upcoming-row"><span class="date-tile"><b>07</b><small>OCT</small></span><span class="upcoming-info"><b>Data Structures quiz</b><small>CS 211 · 9:00 AM</small></span><span class="event-tag quiz">Quiz</span></div>
  <div class="upcoming-row"><span class="date-tile"><b>09</b><small>OCT</small></span><span class="upcoming-info"><b>Calculus II problem set</b><small>MATH 102 · 11:59 PM</small></span><span class="event-tag task">Task</span></div>
 </div>
</div>
<div class="c profile-card">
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
<div class="st"><div class="step-icon add"><a href="https://www.flaticon.com/free-icon/book-and-pencil_11256751" target="_blank" rel="noopener" aria-label="Book and pencil icon by SetitikPixelStudio on Flaticon"><img src="/img/step-add.webp" alt="Add subjects icon"></a></div><h3>Add</h3><p>Enter subjects, units and weights.</p></div>
<div class="st"><div class="step-icon grade"><svg width="70" height="70" viewBox="0 0 80 80" role="img" aria-label="Scorecard showing the 1.00 to 5.00 scale"><rect x="14" y="10" width="52" height="64" rx="9" fill="#fff"/><rect x="28" y="5" width="24" height="12" rx="5" fill="#231815"/><text x="22" y="37" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="13" fill="#231815">1.00</text><path d="M22 46H58" stroke="#c5f0e8" stroke-width="5" stroke-linecap="round"/><path d="M22 46H40" stroke="#006b5e" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="46" r="5" fill="#a84a27"/><text x="58" y="66" text-anchor="end" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="13" fill="#231815">5.00</text></svg></div><h3>Track Scores</h3><p>Log scores as they come to estimate midterm and final grades.</p></div>
<div class="st"><div class="step-icon aim"><a href="https://www.flaticon.com/free-icon/bullseye-with-target-symbol_65591" target="_blank" rel="noopener" aria-label="Bullseye target icon from Flaticon"><img src="/img/step-aim.webp" alt="Aim icon"></a></div><h3>Aim</h3><p>Choose a target grade and study toward it.</p></div>
</div><p class="icon-credit">Icons from <a href="https://www.flaticon.com/" target="_blank" rel="noopener">Flaticon</a>.</p></div></section>

<div class="showbg" aria-label="Akadi app screens"><div class="show-orbit"><span class="show-float sf-one">Your subjects, at a glance</span>
  <span class="show-float sf-two">Upcoming deadlines</span><span class="show-spark">✦</span>
  <span class="show-float sf-three">30:00 · Focus time</span><span class="show-spark">✦</span>
  <span class="show-spark ss-two">✧</span>
</div>
<div class="shows">
  <div class="show-phone show-phone-left">
  <div class="phone-speaker"></div>
  <div class="device-screen">
    <img src="/img/subjects.jpg" alt="Akadi Subjects screen" @error="onPreviewImageError">
    <span class="screen-placeholder"><b>Subjects screen</b></span>
  </div>
</div>
<div class="show-phone show-phone-center">
  <div class="phone-speaker"></div>
  <div class="device-screen">
    <img src="/img/schedule.jpg" alt="Akadi Schedule screen" @error="onPreviewImageError">
    <span class="screen-placeholder"><b>Schedule screen</b></span>
  </div>
</div>
<div class="show-phone show-phone-right">
  <div class="phone-speaker"></div>
  <div class="device-screen">
    <img src="/img/focus.jpg" alt="Akadi Focus screen" @error="onPreviewImageError">
    <span class="screen-placeholder"><b>Focus screen</b></span>
  </div>
</div>
</div>
</div>

<section class="sec" id="faq"><div class="w" style="padding:0"><span class="tag">FAQ</span><h2>Good to know.</h2><div class="faq">
<details open><summary>Is this my official GWA?</summary><p>No. It is a planning estimate. Your registrar has the official grade.</p></details>
<details><summary>What happens to INC and dropped subjects?</summary><p>They stay on their cards and are left out of your GWA.</p></details>
<details><summary>Do I need an account?</summary><p>No. Start as a guest and sync later. How we handle your data is in the <NuxtLink to="/privacy">Privacy policy</NuxtLink> and <NuxtLink to="/cookies">Cookie policy</NuxtLink>.</p></details>
</div></div></section>

<section class="cta" id="get"><span class="badge flower dr" style="width:90px;height:90px;left:5%;top:20px"></span><span class="badge arch dr" style="width:70px;height:78px;right:7%;top:30px;animation-delay:-2s"></span><span class="badge cloud dr" style="width:64px;height:64px;left:12%;bottom:24px;animation-delay:-4s"></span><span class="badge sun dr" style="width:76px;height:76px;right:12%;bottom:20px;animation-delay:-1s"></span><h2>Aim higher.</h2><p>Free to start. Plan your semester in minutes.</p>
<div class="row"><a class="btn" href="#features">Explore features</a><a class="btn alt" href="#features">Learn more</a></div></section>
<footer class="ft">
    <div class="ft-top">
      <div class="ft-brand">
        <a class="brand brand-sm" href="#top"><span class="logo"><img class="lg-light" src="/img/logo-light.png" alt="Akadi" width="720" height="282"><img class="lg-dark" src="/img/logo-dark.png" alt="" width="720" height="282" aria-hidden="true"></span></a>
        <p>Plan your grades. Know your GWA.</p>
        <small>A planning tool, not an official grade source.</small>
      </div>
      <div class="ft-cols">
        <div><h4>Product</h4><a href="#features">Features</a><a href="#how">How it works</a><a href="#faq">FAQ</a></div>
        <div>
          <h4>Legal</h4>
          <NuxtLink v-for="link in COMPLIANCE_NAV_LINKS" :key="link.to" :to="link.to">
            {{ link.label }}
          </NuxtLink>
          <button type="button" class="linkbtn" @click="openManageModal">Cookie settings</button>
        </div>
      </div>
    </div>
    <div class="ft-bot"><span>© 2026 Akadi. All rights reserved.</span><nav class="ft-legal" aria-label="Legal"><NuxtLink to="/privacy">Privacy policy</NuxtLink><NuxtLink to="/terms">Terms</NuxtLink><NuxtLink to="/cookies">Cookies</NuxtLink><NuxtLink to="/data-deletion">Data deletion</NuxtLink></nav></div>
  </footer>
</div>
</div>
</template>

<style scoped>
@font-face{font-family:"Bricolage Grotesque";src:url("/fonts/bricolage.woff2") format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:"Figtree";src:url("/fonts/figtree.woff2") format("woff2");font-weight:300 900;font-display:swap}

.ak{min-height:100vh;--bg:#fff4ef;--card:#fbe5dc;--ink:#231815;--mut:#6d5a52;--rust:var(--cf-color-accent,#a84a27);--teal:#006b5e;--teal-surface:#006b5e;--teal-ink:#fff;--button-ink:#fff;--mint:#c5f0e8;--white:#fff;--dk:#231815;--dkt:#fff4ef;--sun:#ffd96a;--sun-ink:#231815;--sal:#ffb5a0;--sal-ink:#231815;--sal-muted:#4a3a35;--peach:#f6d9c9;
box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media(prefers-color-scheme:dark){.ak:not([data-theme="light"]){color-scheme:dark;--cf-color-text:#fff1ea;--cf-color-text-muted:#c2aaa0;--bg:#1b1311;--card:#2e211d;--ink:#fff1ea;--mut:#c2aaa0;--rust:#e0805c;--teal:#2fb5a0;--teal-surface:#155e55;--teal-ink:#fff1ea;--button-ink:#231815;--mint:#0f3a35;--white:#3a2a25;--dk:#0f0a09;--dkt:#fff4ef;--sun:#765500;--sun-ink:#fff1ea;--sal:#703b32;--sal-ink:#fff1ea;--sal-muted:#f1d4ca;--peach:#49322a}}
.ak[data-theme="dark"]{color-scheme:dark;--cf-color-text:#fff1ea;--cf-color-text-muted:#c2aaa0;--bg:#1b1311;--card:#2e211d;--ink:#fff1ea;--mut:#c2aaa0;--rust:#e0805c;--teal:#2fb5a0;--teal-surface:#155e55;--teal-ink:#fff1ea;--button-ink:#231815;--mint:#0f3a35;--white:#3a2a25;--dk:#0f0a09;--dkt:#fff4ef;--sun:#765500;--sun-ink:#fff1ea;--sal:#703b32;--sal-ink:#fff1ea;--sal-muted:#f1d4ca;--peach:#49322a}
:global(html:has(.ak)){scroll-behavior:smooth}
*{box-sizing:border-box;margin:0}
.ak{background:var(--bg);color:var(--ink);font:400 17px/1.5 Figtree,system-ui,sans-serif}
h1,h2,h3,.logo{font-family:"Bricolage Grotesque",Figtree,sans-serif;font-weight:800;letter-spacing:-.03em;line-height:1}
.w{max-width:1120px;margin:0 auto;padding:0 20px}
nav{display:flex;align-items:center;justify-content:space-between;padding:20px 0}
.logo{font-size:30px;color:var(--rust)}
.logobox{display:inline-block;place-items:center;width:150px;height:80px;border:2px;border-radius:12px;color:var(--rust);font:700 12px Figtree,sans-serif;letter-spacing:.12em}
.logobox.sm{width:104px;height:34px;font-size:10px}
.tg{margin-left:20px;width:42px;height:42px;border:0;border-radius:50%;background:var(--card);color:var(--ink);font-size:19px;cursor:pointer;vertical-align:middle;line-height:1}
.tg:hover{outline:2px solid var(--rust)}
nav a{color:var(--ink);text-decoration:none;font-weight:500;margin-left:24px}
nav .btn{margin-left:24px}
.btn{display:inline-block;background:var(--rust);color:var(--button-ink)!important;padding:13px 24px;border-radius:99px;font-weight:700;text-decoration:none}
.btn.alt{background:var(--card);color:var(--ink)!important}
.btn.dk{background:var(--dk);color:var(--dkt)!important}
.hero{display:grid;grid-template-columns:1.1fr 1fr;gap:32px;align-items:center;padding:36px 0 70px}
.hero h1{font-size:clamp(46px,7vw,84px)}
.hero h1 em{font-style:normal;color:var(--teal)}
.hero p{margin:22px 0 28px;color:var(--mut);font-size:19px;max-width:30em}
.row{display:flex;gap:12px;flex-wrap:wrap}
.stage{position:relative;background:var(--mint);border-radius:40px;min-height:560px;display:flex;justify-content:center;align-items:flex-end;overflow:hidden}
.phone{width:290px;background:var(--bg);border:9px solid #231815;border-bottom:0;border-radius:40px 40px 0 0;padding:10px;height:500px;overflow:hidden}
.phone img{display:block;width:100%;height:100%;object-fit:cover;object-position:top center;border-radius: 22px 22px 0 0;}
.gwa{background:#231815;color:#fff4ef;border-radius:20px;padding:16px}
.gwa small{opacity:.75;font-size:12px}.gwa b{display:block;font:800 44px "Bricolage Grotesque";letter-spacing:-.03em}
.bar{height:6px;background:#4a3a35;border-radius:9px;margin-top:6px}.bar i{display:block;height:100%;width:62%;background:#ff9e82;border-radius:9px}
.mini{background:var(--card);border-radius:16px;padding:12px;margin-top:10px;font-size:13px;display:flex;gap:10px;align-items:center}
.mini b{display:block;font-size:14px}.mini span{color:var(--rust);font-weight:700}
.badge{position:relative;display:inline-grid;place-items:center;width:44px;height:44px;flex:none;color:#fff;font:800 15px "Bricolage Grotesque"}
.badge>*{position:relative;z-index:2}
.flower{color:var(--button-ink)}
.flower::before,.flower::after{content:"";position:absolute;inset:3px;background:var(--rust);border-radius:30%}
.flower::after{transform:rotate(45deg)}
.arch{background:var(--teal-surface);border-radius:50% 50% 12px 12px/60% 60% 12px 12px;color:var(--teal-ink)}
.sun{color:var(--sun-ink)}.sun::before,.sun::after{content:"";position:absolute;inset:3px;background:var(--sun);border-radius:30%}.sun::after{transform:rotate(45deg)}
.cloud{background:var(--sal);border-radius:46% 54% 50% 50%;color:var(--sal-ink)}
.float{position:absolute;background:var(--white);border-radius:20px;padding:12px 16px;font-size:14px;font-weight:700;box-shadow:0 10px 30px #0002}
.f1{top:34px;left:20px}.f2{top:130px;right:18px;background:var(--rust);color:var(--button-ink)}
.logos{background:var(--card);border-radius:28px;padding:22px 28px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;color:var(--mut);font-weight:700}
.sec{padding:90px 0 0}
.tag{display:inline-block;border:1.5px solid var(--ink);border-radius:99px;padding:3px 14px;font-size:13px;font-weight:700;margin-bottom:16px}
h2{font-size:clamp(34px,5vw,56px);max-width:14em}
.sec>.w>p{color:var(--mut);margin-top:14px;max-width:34em}
.bento{display:grid;grid-template-columns:repeat(6,1fr);gap:16px;margin-top:40px}
.c{background:var(--card);border-radius:32px;padding:28px;grid-column:span 2;overflow:hidden}
.c.big{grid-column:span 3}
.c.teal{background:var(--teal-surface);color:var(--teal-ink)}.c.teal p{color:#d6f4ee}
.c.mint{background:var(--mint)}
.c h3{font-size:28px;margin-bottom:10px}.c p{color:var(--mut);font-size:16px}
.need{display:flex;gap:14px;align-items:center;background:var(--mint);border-radius:24px;padding:14px;margin-top:20px}
.need .arch{width:64px;height:70px;color:var(--teal-ink);display:grid;place-items:center;text-align:center;font:800 24px "Bricolage Grotesque";line-height:1;flex:none}
.need .arch small{display:block;font:700 10px Figtree}
.need b{display:block;font-size:17px}.need span{font-size:13px;color:var(--mut)}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}
.chips i{font-style:normal;background:var(--white);border-radius:12px;padding:8px 12px;font-weight:700;font-size:14px}
.chips i.on{background:var(--teal-surface);color:var(--teal-ink)}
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
.ring{width:150px;height:150px;border-radius:50%;background:var(--teal-surface);color:var(--teal-ink);display:grid;place-items:center;font:800 34px "Bricolage Grotesque";margin:30px auto 0;box-shadow:0 0 0 10px var(--mint)}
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
.grade-options button.on{background:var(--teal-surface);color:var(--teal-ink)}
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
.task-count{font-size:10px;font-weight:900;background:var(--white);padding:7px 10px;border-radius:99px;color:var(--ink)}
.calendar-panel{margin-top:15px;background:var(--white);border-radius:20px;padding:15px 14px 12px;box-shadow:0 8px 22px #4220150b}
.cal-head{display:flex;justify-content:space-between;align-items:center;font-size:13px;margin-bottom:12px}
.cal-head b{font-size:14px}
.cal-arrows{font-size:20px;color:var(--mut);letter-spacing:2px}
.cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;text-align:center}
.cal-grid span{height:27px;display:grid;place-items:center;border-radius:9px;font-size:11px;font-weight:800;color:var(--ink)}
.cal-grid span:nth-child(-n+7){height:20px;font-size:9px;color:var(--mut);font-weight:900}
.cal-grid span.muted-day{color:#c6b9b0}
.cal-grid span.event{background:var(--peach);color:var(--ink);position:relative}
.cal-grid span.event:after{content:"";position:absolute;width:4px;height:4px;border-radius:50%;background:var(--rust);bottom:2px}
.cal-grid span.today{background:var(--teal-surface);color:var(--teal-ink);box-shadow:0 3px 8px #08796d35}
.calendar-legend{display:flex;gap:14px;margin-top:12px;padding-top:10px;border-top:1px solid #eee2da}
.calendar-legend span{display:flex;align-items:center;gap:5px;font-size:9px;color:var(--mut);font-weight:800}
.dot{width:7px;height:7px;border-radius:50%;display:inline-block}
.dot.exam{background:var(--rust)}.dot.task{background:#e8b9a1}.dot.today-dot{background:var(--teal)}
.upcoming-list{display:grid;gap:7px;margin-top:12px}
.upcoming-row{display:flex;align-items:center;gap:9px;background:var(--white);border-radius:13px;padding:8px}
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
.profile-avatar{width:48px;height:48px;display:grid;place-items:center;border-radius:16px 16px 16px 5px;background:var(--teal-surface);color:var(--teal-ink);font:900 24px "Bricolage Grotesque";box-shadow:4px 4px 0 var(--mint)}
.profile-name{display:grid;gap:3px;flex:1}
.profile-name b{font-size:14px}
.profile-name small{font-size:10px;color:var(--mut);font-weight:700}
.profile-edit{font-size:10px;font-weight:900;color:var(--ink);background:var(--peach);padding:6px 9px;border-radius:99px}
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
.profile-settings>div{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--card);font-size:10px;font-weight:800}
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
.wk i:nth-child(n+3){background:linear-gradient(to top,#d8330c,#ff8a1f 60%,#ffd25a);box-shadow:0 0 14px #ff7a2a55}
.upcoming-row{background:var(--white)}
.date-tile{background:var(--card)}
.upcoming-info b{color:var(--ink)}
.event-tag{font-size:10px;padding:6px 11px;background:#a84a27;color:#fff}
.event-tag.task{background:#006b5e;color:#fff}

/* Reference refresh: image slots, step icons, streak and footer */
:root{--footer-bg:#1b1311;--footer-link:#f2a000;--footer-muted:#c5b5ad}
.steps{gap:24px;margin-top:38px}
.st{background:var(--card);border:0;border-radius:28px;padding:24px 22px 26px;text-align:center;overflow:hidden;transition:transform .35s,box-shadow .35s}
.st:hover{transform:translateY(-8px);box-shadow:0 18px 38px #0002}
.st .step-icon{width:124px;height:124px;margin:0 auto 14px;display:grid;place-items:center;overflow:hidden;transition:transform .35s}
.st:hover .step-icon{transform:translateY(-5px) rotate(-3deg) scale(1.04)}
.step-icon.add{background:#e98562;border-radius:48% 52% 50% 50%}
.step-icon.grade{background:#2fb5a0;border-radius:50% 50% 12px 12px/60% 60% 12px 12px}
.step-icon.aim{background:#ffb5a0;border-radius:50%}
.step-icon img{width:76px;height:76px;object-fit:contain;display:block}
.icon-credit{margin-top:12px;color:var(--mut);font-size:11px;text-align:center}
.icon-credit a{color:var(--mut)}
.st h3{font-size:30px;margin:0 0 9px}
.st p{min-height:3em;color:var(--mut)}
.step-photo{height:185px;margin-top:22px;border:2px dashed #b98d7b;border-radius:20px;background:linear-gradient(145deg,#fff8f3,#f2ddd2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#8d6252;font-size:13px;font-weight:700;transition:transform .4s,background .4s}
.step-photo strong{font:800 15px 'Bricolage Grotesque';color:#69483c}
.step-photo code{font-size:11px;font-weight:500;color:#98796d}
.st:hover .step-photo{transform:scale(1.025);background:#fff2e9}
/* Replace illustrated phones with one real screenshot placeholder */
.phone-screenshot{display:block;width:100%;max-width:760px;max-height:560px;object-fit:contain;margin:0 auto;border-radius:26px}
.showbg{padding:28px 28px 0;margin-top:86px;min-height:450px;display:flex;justify-content:center;align-items:flex-end}
.shows{width:100%;max-width:900px;display:block}
.phone-shot-slot{width:min(100%,760px);height:410px;margin:0 auto;border:3px dashed #79b9aa;border-bottom:0;border-radius:34px 34px 0 0;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:#d7f5ed;overflow:hidden;transition:background .3s}
.phone-shot-slot:hover{background:rgba(255,255,255,.14)}
.phone-shot-slot strong{display:block;font:800 22px 'Bricolage Grotesque';margin-bottom:8px;color:#fff}
.phone-shot-slot code{font-size:12px;color:#b5e4d9}
/* Five same-color study bars with flame at the upper-left */
.fire{display:flex;align-items:flex-end;gap:12px;margin-top:14px}
.fw{position:relative;width:44px;height:58px;display:block}
.fw::before{content:"";position:absolute;left:-14px;right:-14px;bottom:-8px;height:46px;background:radial-gradient(closest-side,#ff7a2a55,transparent);border-radius:50%}
.flame{position:relative;width:44px;height:58px;display:block;overflow:visible;transform-origin:50% 100%;animation:flick 1.1s ease-in-out infinite!important;filter:drop-shadow(0 0 9px #ff7a2a99)}
.flame .in{transform-box:fill-box;transform-origin:50% 100%;animation:flick .8s ease-in-out infinite reverse!important}
.em{position:absolute;bottom:34px;width:4px;height:4px;border-radius:50%;background:#ffb02e;opacity:0;animation:ember 2.4s ease-out infinite!important}
@keyframes flick{0%,100%{transform:scale(1,1) rotate(-1.5deg)}25%{transform:scale(1.05,1.1) rotate(2deg)}50%{transform:scale(.96,1.03) rotate(-2deg)}75%{transform:scale(1.04,1.07) rotate(1.5deg)}}
@keyframes ember{0%{opacity:0;transform:translate(0,0) scale(1)}15%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-52px) scale(.3)}}
/* Footer based on the supplied dark reference */
.ft-cols{display:flex;flex-direction:column;align-items:flex-start;gap:24px;}
.ft-cols>div{display:block;min-width:0;}
.ft-cols h4{display:block;margin:0 0 7px;font:800 18px/1.2 "Bricolage Grotesque",sans-serif;color:var(--ink);}
.ft-cols a{display:inline-block;margin:0 34px 0 26px;color:#fff;font-size:14px;line-height:1.5;white-space:nowrap;}
.ft-cols a:hover{color:#f2a34b}
@media(max-width:560px){.ft-cols{width:auto;display:flex;flex-direction:column;gap:22px}.ft-cols a{margin-right:22px;font-size:13px}}

/* Updated streak card: match the warm orange activity bars and flame/count layout */
.streak-card .streak-visual{margin-top:24px}
.streak-card .wk{height:118px;align-items:flex-end;gap:8px;margin:0;padding:0 2px}
.streak-card .wk i{min-width:0;border-radius:10px 10px 4px 4px;background:linear-gradient(to top,#df390c 0%,#ff7818 58%,#ffd15a 100%);box-shadow:0 0 13px #ff7a2a35;transform-origin:bottom;animation:bar-rise .9s cubic-bezier(.2,.8,.2,1) both}
.streak-card .wk i:nth-child(1){animation-delay:.12s}.streak-card .wk i:nth-child(2){animation-delay:.22s}.streak-card .wk i:nth-child(3){animation-delay:.32s}.streak-card .wk i:nth-child(4){animation-delay:.42s}.streak-card .wk i:nth-child(5){animation-delay:.52s}
.streak-bottom{display:flex;align-items:center;gap:10px;margin-top:13px}
.streak-bottom .fire{margin:0;align-items:center;gap:0;height:48px}
.streak-bottom .fw{width:40px;height:48px}
.streak-bottom .flame{width:40px;height:48px}
.streak-bottom .sn b{font-size:34px;line-height:.95}
.streak-bottom .sn span{font-size:11px;margin-top:4px}
@keyframes bar-rise{from{transform:scaleY(.05);opacity:.3}to{transform:scaleY(1);opacity:1}}

/* Three attachable app screenshots in animated phone frames */
.showbg{position:relative;isolation:isolate;min-height:510px;padding:38px 20px 0;margin-top:82px;overflow:hidden;background:#064d43;border-radius:42px}
.showbg:before{content:"";position:absolute;z-index:-1;width:520px;height:430px;left:50%;top:20px;transform:translateX(-50%);background:#f2b5a0;border-radius:48% 52% 42% 58%/50% 42% 58% 50%;opacity:.78;animation:morph 10s ease-in-out infinite}
.showbg:after{content:"";position:absolute;z-index:-1;inset:0;background:radial-gradient(circle at 50% 25%,#ffffff15,transparent 55%)}
.shows{position:relative;z-index:2;max-width:900px;display:flex;justify-content:center;align-items:flex-end;gap:clamp(10px,3vw,28px);margin:0 auto}
.show-phone{position:relative;flex:0 1 245px;height:430px;padding:9px;background:#17100f;border:2px solid #46302b;border-radius:34px 34px 0 0;box-shadow:0 22px 45px #160b0a55;overflow:hidden;transform-origin:50% 100%;animation:phone-enter .9s cubic-bezier(.2,.8,.2,1) both}
.show-phone-left{height:385px;transform:rotate(-5deg);animation-delay:.12s}
.show-phone-center{height:460px;z-index:3;animation-delay:.28s}
.show-phone-right{height:385px;transform:rotate(5deg);animation-delay:.44s}
.phone-speaker{position:absolute;z-index:4;top:7px;left:50%;width:52px;height:9px;transform:translateX(-50%);background:#17100f;border-radius:0 0 9px 9px}
.device-screen{position:relative;width:100%;height:100%;overflow:hidden;border-radius:25px 25px 0 0;background:#fff4ef;display:flex;align-items:center;justify-content:center}
.device-screen img{display:block;width:100%;height:100%;object-fit:cover;object-position:top center}
.device-screen.empty{background:linear-gradient(160deg,#fff7f1,#f1d8cb);border:1px dashed #b98d7b}
.screen-placeholder{display:none;position:absolute;inset:0;padding:20px;align-items:center;justify-content:center;flex-direction:column;text-align:center;color:#805746;gap:8px}
.device-screen.empty .screen-placeholder{display:flex}
.screen-placeholder b{font:800 19px "Bricolage Grotesque"}
.screen-placeholder small{font-size:10px;overflow-wrap:anywhere}
.show-orbit{position:absolute;z-index:4;inset:0;pointer-events:none}
.show-float{position:absolute;padding:11px 16px;border-radius:99px;background:#fff4ef;color:#33221d;font-size:12px;font-weight:800;box-shadow:0 10px 25px #160b0a30;animation:bob 5s ease-in-out infinite}
.sf-one{top:55px;left:5%;}
.sf-two{top:35px;right:45%;background:#683b2f;color:#fff4ef;animation-delay:-2s}
.sf-three{top:110px;right:5%;background:#e98562;color:#231815;animation-delay:-2s}
.show-spark{position:absolute;top:48%;left:8%;font-size:25px;color:#ffd96a;animation:tw 2.5s ease-in-out infinite}
.ss-two{top:30%;left:auto;right:50%;animation-delay:-1s}
@keyframes phone-enter{from{opacity:0;translate:0 45px;scale:.92}to{opacity:1;translate:0 0;scale:1}}
@media(max-width:700px){.showbg{min-height:390px;padding:28px 10px 0;border-radius:30px}.shows{gap:8px}.show-phone{flex-basis:31%;height:300px;padding:6px;border-radius:24px 24px 0 0}.show-phone-left,.show-phone-right{height:265px}.show-phone-center{height:325px}.device-screen{border-radius:18px 18px 0 0}.phone-speaker{width:38px;height:7px}.show-float{font-size:9px;padding:8px 10px}.sf-one{top:26px;left:3%}.sf-two{top:65px;right:3%}.sf-three{top:15px;left:50%}}
@media(max-width:420px){.show-phone{flex-basis:32%;height:250px}.show-phone-left,.show-phone-right{height:220px}.show-phone-center{height:275px}.showbg{min-height:330px}.screen-placeholder{padding:8px}.screen-placeholder b{font-size:12px}.screen-placeholder small{font-size:8px}}
@media(prefers-reduced-motion:reduce){.streak-card .wk i,.show-phone,.show-float,.showbg:before{animation:none!important}}
/* v7: streak flame above bars, theme-aware text, screenshots sit lower */
.streak-flame{display:flex;justify-content:center;margin-bottom:6px}
.streak-flame .fire{position:relative;margin:0;height:52px;align-items:center;justify-content:center}
.streak-flame .fw{width:40px;height:48px}
.streak-flame .flame{width:40px;height:48px}
.streak-bottom{justify-content:center;margin-top:12px}
.streak-bottom .sn{align-items:center;text-align:center}
.shows{margin-bottom:-20px}
.show-float{background:#fff4ef;color:#33221d}
.sf-two{background:#683b2f;color:#fff4ef}
.sf-three{background:#e98562;color:#fff}
.ak[data-theme="dark"] .show-float{background:#3a2a25;color:#fff1ea}
.ak[data-theme="dark"] .sf-two{background:#683b2f;color:#fff1ea}
.ak[data-theme="dark"] .sf-three{background:#e0805c;color:#231815}
@media(prefers-color-scheme:dark){.ak:not([data-theme="light"]) .show-float{background:#3a2a25;color:#fff1ea}.ak:not([data-theme="light"]) .sf-two{background:#683b2f;color:#fff1ea}.ak:not([data-theme="light"]) .sf-three{background:#e0805c;color:#231815}}
.ft-cols a{color:var(--ink)}
.ft-cols a:hover{color:var(--rust)}
.ft a{color:var(--ink)}
.linkbtn{background:none;border:0;padding:0;color:var(--ink);font:inherit;cursor:pointer;text-align:left}
.screen-placeholder{color:#805746}
.ak[data-theme="dark"] .step-photo{background:linear-gradient(145deg,#3a2a25,#2e211d);border-color:#7a5a4d;color:#e8cfc4}
.ak[data-theme="dark"] .step-photo strong{color:#fff1ea}
.ak[data-theme="dark"] .step-photo code{color:#d2b6aa}
@media(prefers-color-scheme:dark){.ak:not([data-theme="light"]) .step-photo{background:linear-gradient(145deg,#3a2a25,#2e211d);border-color:#7a5a4d;color:#e8cfc4}.ak:not([data-theme="light"]) .step-photo strong{color:#fff1ea}.ak:not([data-theme="light"]) .step-photo code{color:#d2b6aa}}
@media(max-width:700px){.shows{margin-bottom:-12px}}

/* v8: flame above each bar, streak count at the left */
.streak-card .wk{height:170px}
.bc{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px}
.bc i{flex:none;width:100%}
.bflame{flex:none;width:24px;height:30px;overflow:visible;transform-origin:50% 100%;animation:flick 1.1s ease-in-out infinite!important;filter:drop-shadow(0 0 7px #ff7a2a99)}
.bflame .in{transform-box:fill-box;transform-origin:50% 100%;animation:flick .8s ease-in-out infinite reverse!important}
.bc:nth-child(2) .bflame{animation-delay:-.3s!important}.bc:nth-child(3) .bflame{animation-delay:-.6s!important}.bc:nth-child(4) .bflame{animation-delay:-.9s!important}.bc:nth-child(5) .bflame{animation-delay:-.2s!important}
.bc:nth-child(1) i{animation-delay:.12s}.bc:nth-child(2) i{animation-delay:.22s}.bc:nth-child(3) i{animation-delay:.32s}.bc:nth-child(4) i{animation-delay:.42s}.bc:nth-child(5) i{animation-delay:.52s}
.streak-bottom{justify-content:flex-start}
.streak-bottom .sn{align-items:flex-start;text-align:left}

/* v9: all flames level along the top */
.streak-card .wk{height:172px;padding-top:38px}
.bc{height:100%;position:relative;gap:0;justify-content:flex-end}
.bflame{position:absolute;top:-38px;left:0;right:0;margin:0 auto}
/* streak card: flame + count on top, five glowing bars below */
.streak-card .streak-top{display:flex;align-items:center;gap:14px;margin-top:22px}
.streak-card .streak-top .fw{width:44px;height:54px;flex:none}
.streak-card .streak-top .flame{width:44px;height:54px}
.streak-card .streak-top .sn{align-items:flex-start;text-align:left}
.streak-card .streak-top .sn b{font-size:52px;line-height:.9}
.streak-card .streak-top .sn span{font-size:13px;margin-top:6px}
.streak-card .wk{display:flex;height:132px;gap:10px;margin:22px 0 0;padding:0 2px;align-items:flex-end}
.streak-card .wk i{flex:1;min-width:0;border-radius:12px 12px 5px 5px;background:linear-gradient(to top,#d8330c,#ff7a1a 58%,#ffc24a);box-shadow:0 0 18px #ff7a2a66,inset 0 1px 0 #ffffff55}
/* track your scores: app-style subject rows */
.ts-list{margin-top:18px;padding:10px;border-radius:24px;background:#ffffff59;display:grid;gap:8px}
.ts-row{display:flex;align-items:center;gap:14px;background:var(--white);border-radius:18px;padding:10px 14px 10px 10px}
.ts-row .badge{margin-right:2px}
.ts-t{display:grid;gap:1px;min-width:0;flex:1}
.ts-t b{font:700 16px "Bricolage Grotesque";color:var(--ink)}
.ts-t small{font-size:13px;color:var(--mut)}
.ts-t em{font:700 13px Figtree,sans-serif;font-style:normal;color:#166534}
.ts-go{font-size:26px;line-height:1;color:var(--mut)}
.ak[data-theme="dark"] .ts-t em{color:#7ddba3}
@media(prefers-color-scheme:dark){.ak:not([data-theme="light"]) .ts-t em{color:#7ddba3}}
/* footer legal links */
.ft-bot{display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:space-between;align-items:center}
.ft-legal{display:flex;flex-wrap:wrap;gap:6px 18px}
.ft-legal a{color:var(--ink)}.ft-legal a:hover{color:var(--rust)}
.faq p a{color:var(--rust);text-decoration:underline}
/* light/dark switch animation */
@media(prefers-reduced-motion:no-preference){
.ak.theming,.ak.theming *,.ak.theming *::before,.ak.theming *::after{transition:background-color .55s ease,color .55s ease,border-color .55s ease,box-shadow .55s ease,fill .55s ease,stroke .55s ease!important}
.ak.theming .tg svg{animation:tg-spin .6s cubic-bezier(.2,.8,.2,1)!important}
@keyframes tg-spin{from{transform:rotate(-120deg) scale(.4);opacity:0}to{transform:none;opacity:1}}
}
/* logo: cream wordmark in dark mode, rust wordmark in light mode */
.logo{display:inline-flex;align-items:center;line-height:0}
.logo img{height:46px;width:auto;display:block}
.brand-sm .logo img{height:42px}
.lg-dark{display:none!important}
.ak[data-theme="dark"] .lg-light{display:none!important}
.ak[data-theme="dark"] .lg-dark{display:block!important}
@media(prefers-color-scheme:dark){.ak:not([data-theme="light"]) .lg-light{display:none!important}.ak:not([data-theme="light"]) .lg-dark{display:block!important}}
@media(max-width:700px){.logo img{height:38px}}
</style>
