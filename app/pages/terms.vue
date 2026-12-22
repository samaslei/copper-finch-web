<script setup lang="ts">
import { getComplianceIdentity } from '~/data/compliance'
import { THEME_PREFERENCE_STORAGE_KEY } from '~/utils/themePreference'

definePageMeta({
  layout: 'compliance',
})

const identity = getComplianceIdentity()

useHead({
  title: 'Terms of Service',
})
</script>

<template>
  <div>
    <CfBadge tone="accent">Effective {{ identity.effectiveDate }}</CfBadge>
    <h1>Terms of Service</h1>
    <p>
      These Terms of Service govern your use of <strong>{{ identity.appName }}</strong>
      (<code>{{ identity.appUrl }}</code>), provided by
      <strong>{{ identity.companyName }}</strong> (project code name
      <strong>{{ identity.projectCodeName }}</strong>). By accessing this website, you agree
      to these terms.
    </p>

    <h2>1. Purpose of the Service</h2>
    <p>
      {{ identity.appName }} is a student-first academic planning and organization tool
      designed around the Philippine 1.00&ndash;5.00 university grading scale, subject units,
      weighted midterm/final grades, incomplete (<code>INC</code>) and dropped
      (<code>DRP</code>) rules, upcoming deadlines/exams, and study timers (Pomodoro and
      stopwatch).
    </p>

    <CfAlert tone="warning" title="Academic Planning Disclaimer (Not an Official Record)">
      <p>
        Calculated subject standings, semester/cumulative GWA, and target-grade results are
        planning estimates derived from the grades and weights you enter. {{ identity.appName }}
        is not a university system of record, does not import official transcripts, and does
        not guarantee academic outcomes. Your institution&rsquo;s official grades and academic
        standing always govern.
      </p>
    </CfAlert>

    <h2>2. Current Website Features</h2>
    <ul>
      <li>
        The web client currently provides the landing page and compliance pages, along with
        cookie-consent and optional theme preferences.
      </li>
      <li>
        Academic workspace features, guest academic-record storage, and student sign-in and
        synchronization are described in project specifications but are not currently
        exposed by this web client.
      </li>
      <li>
        The contact form prepares a message in your browser and attempts to copy it to your
        clipboard. It does not send the message; you must paste and email it yourself.
      </li>
    </ul>
    <p>
      If you allow Preferences storage, the selected light or dark theme is saved in browser
      storage under <code>{{ THEME_PREFERENCE_STORAGE_KEY }}</code>. Opting out removes the
      saved choice.
    </p>

    <h2>3. Acceptable Use</h2>
    <p>You agree not to:</p>
    <ul>
      <li>
        Attempt to access, modify, or enumerate another student&rsquo;s records or bypass
        bearer-token authentication or Row-Level Security controls.
      </li>
      <li>
        Send automated excessive traffic or oversized payloads (the API enforces a 1 MB body
        limit, 100-record batch limit, and Vercel Hobby 10-second execution limit).
      </li>
      <li>
        Submit unlawful, abusive, or misleading content through feedback and bug reporting
        channels.
      </li>
    </ul>

    <h2>4. Service Availability &amp; MVP Status</h2>
    <p>
      The website and its features may change, be temporarily unavailable, or be
      discontinued as development progresses. The academic workspace, browser guest-record
      storage, and sign-in/synchronization features described in project specifications are
      not currently exposed by this web client.
    </p>

    <h2>5. Policy Updates &amp; Contact</h2>
    <p>
      Questions may be sent to
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>.
      You can also use the <NuxtLink to="/contact">contact page</NuxtLink>; its form only
      prepares a draft and does not send it.
    </p>
  </div>
</template>
