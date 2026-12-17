<script setup lang="ts">
import {
  buildDeletionMailtoHref,
  getComplianceIdentity,
} from '~/data/compliance'
import { COOKIE_CONSENT_STORAGE_KEY } from '~/utils/cookieConsent'
import { THEME_PREFERENCE_STORAGE_KEY } from '~/utils/themePreference'

definePageMeta({
  layout: 'compliance',
})

const identity = getComplianceIdentity()
const deletionMailtoHref = buildDeletionMailtoHref(identity)

useHead({
  title: 'Account & Data Deletion',
})
</script>

<template>
  <div>
    <CfBadge tone="accent">Effective {{ identity.effectiveDate }}</CfBadge>
    <h1>Account &amp; Data Deletion</h1>
    <p>
      You control your data in <strong>{{ identity.appName }}</strong>. Because guest data
      lives in your browser and synced account data lives on our servers, use the steps
      below for each type of data.
    </p>

    <CfCard>
      <template #header>
        <h2 class="deletion-card__heading">Request Account &amp; Server Data Deletion</h2>
      </template>
      <p>
        Send a prefilled deletion request to
        <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>. Include
        your registered email address or <code>student_uuid</code> (and, if you submitted a
        guest feedback report, the contact email or report title).
      </p>
      <template #footer>
        <CfButton :href="deletionMailtoHref" variant="danger" size="lg">
          Request Data Deletion via Email
        </CfButton>
      </template>
    </CfCard>

    <h2>1. What Happens When an Account Is Deleted</h2>
    <p>
      Based on our PostgreSQL schema (<code>db-schema/v1.0.0.sql</code>), deleting a user
      record in <code>auth.users</code> triggers:
    </p>
    <ul>
      <li>
        <strong>Automatic profile cascade:</strong> Your row in
        <code>public.student_profiles</code> is removed via <code>ON DELETE CASCADE</code>.
      </li>
      <li>
        <strong>Trigger cleanup (<code>delete_auth_user_data()</code>):</strong> All rows
        matching your <code>student_uuid</code> are permanently deleted from
        <code>terms</code>, <code>subjects</code>, <code>subject_grades</code>,
        <code>target_grade_plans</code>, <code>work_items</code>,
        <code>focus_sessions</code>, <code>focus_session_intervals</code>, and
        <code>feedback_reports</code>.
      </li>
    </ul>

    <CfAlert tone="warning" title="Current backend limitations to note">
      <ul>
        <li>
          <code>copper-finch-api</code> does not yet expose an automated self-service account
          deletion endpoint, so server deletion requests are currently processed via email.
        </li>
        <li>
          Feedback or bug reports submitted without signing in have
          <code>student_uuid = NULL</code> and are not matched automatically by
          <code>delete_auth_user_data()</code>; mention your report title or optional
          <code>contact_email</code> in your email request so we can remove them.
        </li>
        <li>
          Standard Vercel HTTP edge logs rotate according to Vercel&rsquo;s platform log
          retention schedule.
        </li>
      </ul>
    </CfAlert>

    <h2>2. Deleting Browser-Stored Data</h2>
    <p>
      <code>copper-finch-web</code> stores your cookie preference in
      <code>localStorage</code> under <code>{{ COOKIE_CONSENT_STORAGE_KEY }}</code>. If you
      allow Preferences storage, your theme choice is also saved under
      <code>{{ THEME_PREFERENCE_STORAGE_KEY }}</code>; opting out removes that choice. Once
      guest academic workspace storage (IndexedDB) is enabled, your local terms, subjects,
      grades, and study sessions will remain solely on your device until you clear site data
      in your browser settings.
    </p>
  </div>
</template>

<style scoped>
.deletion-card__heading {
  margin: 0;
  font-size: var(--cf-text-xl);
  border-top: none;
  padding-top: 0;
}
</style>
