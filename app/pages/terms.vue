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

    <h2>2. Guest Mode and Optional Accounts</h2>
    <ul>
      <li>
        <strong>Guest use:</strong> Core planning workflows are designed to work on your
        device without creating an account. Guest records stored in browser storage are not
        synced to a server and can be lost if you clear browser data or change devices.
      </li>
      <li>
        <strong>Account sync:</strong> When authentication and sync are enabled, creating an
        account allows supported academic records to be backed up and synchronized across
        devices via <code>copper-finch-api</code> and Supabase.
      </li>
      <li>
        <strong>Theme preference:</strong> If you allow Preferences storage, your selected
        light or dark theme is saved in browser storage under
        <code>{{ THEME_PREFERENCE_STORAGE_KEY }}</code>. Opting out removes the saved choice.
      </li>
      <li>
        <strong>No institutional roles:</strong> The MVP supports individual students only;
        there are no teacher, parent, or university administrator accounts.
      </li>
    </ul>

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
      {{ identity.appName }} is provided free of charge during MVP development with no
      advertising or paid tiers. Hosting on Vercel Hobby limits server functions to a
      10-second timeout, and backend authentication currently uses development stub tokens
      until full student sign-in is deployed. We may update, suspend, or discontinue
      features as development progresses.
    </p>

    <h2>5. Policy Updates &amp; Contact</h2>
    <p>
      When storage keys, server data schemas, or third-party providers change, we update
      these compliance documents and their effective date. Questions may be sent to
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>.
    </p>
  </div>
</template>
