<script setup lang="ts">
import { getComplianceIdentity } from '~/data/compliance'

definePageMeta({ layout: 'compliance' })

const identity = getComplianceIdentity()

useHead({ title: `About ${identity.appName}` })
</script>

<template>
  <div>
    <span class="eyebrow">Our story</span>
    <h1>About Akadi</h1>
    <p class="lead">
      A student-first academic hub designed around Philippine university grading, deadlines,
      exams, and focused study.
    </p>
    <p>Updated {{ identity.effectiveDate }}</p>

    <div class="panel">
      <h2>Know where you stand.</h2>
      <p>
        {{ identity.appName }} is designed to bring grade and GWA planning together with
        practical tools for organizing academic work and focused study.
      </p>
    </div>

    <h2>Why Akadi?</h2>
    <p>
      The project aims to make academic planning easier to understand by keeping grading
      inputs, weights, scale, exclusions, and assumptions visible alongside estimates, and
      by keeping actionable work distinct from date-based events.
    </p>

    <h2>What Akadi is designed to help with</h2>
    <h3>Academic overview</h3>
    <p>
      Review a selected term, subject standing, estimated GWA when calculable, and upcoming
      academic work.
    </p>
    <h3>Terms and subjects</h3>
    <p>Organize terms, subjects, units, and supported grade information.</p>
    <h3>Grade and GWA planning</h3>
    <p>
      Estimate subject results, semester and cumulative GWA, and target grades when the
      required grading information is available.
    </p>
    <h3>Tasks and examinations</h3>
    <p>
      Organize tasks, deadlines, exams, and quizzes, with actionable work distinct from
      date-based events.
    </p>
    <h3>Focus tools</h3>
    <p>Use a Pomodoro timer or stopwatch and associate study sessions with a subject.</p>

    <CfAlert tone="info" title="Feature availability">
      <p>
        These capabilities are described in the product specifications and API. The current
        web client does not yet expose the full academic workspace, guest-record storage, or
        sign-in and synchronization flows.
      </p>
    </CfAlert>

    <h2>Our mission</h2>
    <p>
      Our mission is to make academic planning simpler and more understandable through
      practical tools that support organization, productivity, and informed decisions.
    </p>

    <section class="developers" aria-labelledby="developers-title">
      <h2 id="developers-title">Meet the Developers</h2>
      <p>
        Akadi was created by a team of developers working to make academic planning easier
        and more accessible for students.
      </p>
      <div class="panel">
        <h3>Sam Ashley L. Faller</h3>
        <p><strong>Role:</strong> Creative/Business Lead / Product Manager / Test Engineer</p>
      </div>
      <div class="panel">
        <h3>Frans Andrew B. Vermeir</h3>
        <p>
          <strong>Role:</strong> Product Manager / Android Developer / Test Engineer / UI/UX
          Designer
        </p>
      </div>
      <div class="panel">
        <h3>Chunlan A. Jabines</h3>
        <p><strong>Role:</strong> Android Developer / Test Engineer</p>
      </div>
      <div class="panel">
        <h3>John Franco M. Sanchez</h3>
        <p><strong>Role:</strong> UI/UX Designer / Web Developer</p>
      </div>
      <div class="panel">
        <h3>Princess Joy Marie A. Madijanon</h3>
        <p><strong>Role:</strong> Web Developer</p>
      </div>
    </section>

    <h2>Academic reminder</h2>
    <div class="note">
      Grade, GWA, and target calculations are estimates based on the information and grading
      setup entered or selected by the user. They may differ from a university&rsquo;s official
      computation. Akadi is not a school system of record; official university grades and
      policies prevail.
    </div>
    <p><NuxtLink class="btn" to="/#features">Explore Akadi</NuxtLink></p>
  </div>
</template>
