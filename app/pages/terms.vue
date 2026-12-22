<script setup lang="ts">
import { getComplianceIdentity } from '~/data/compliance'
import { THEME_PREFERENCE_STORAGE_KEY } from '~/utils/themePreference'

definePageMeta({ layout: 'compliance' })

const identity = getComplianceIdentity()

useHead({ title: 'Terms of Service' })
</script>

<template>
  <div>
    <span class="eyebrow">Legal</span>
    <h1>Terms of Service</h1>
    <p class="lead">Please read these terms before using {{ identity.appName }}.</p>
    <p>Effective {{ identity.effectiveDate }}</p>

    <h2>1. About Akadi</h2>
    <p>
      {{ identity.appName }} is a student-focused academic planning project designed around
      Philippine university grading, grade and GWA estimates, academic work, and study
      sessions. The web client currently provides its landing page and compliance pages;
      the full academic workspace is described in the product specifications but is not
      exposed by this website.
    </p>
    <p>
      Akadi is a planning product, not a university system of record, official transcript,
      or substitute for your institution's academic policies.
    </p>

    <h2>2. Eligibility and Accounts</h2>
    <p>
      This website does not currently offer student account registration, sign-in, or
      account synchronization. The API and product specifications describe account and
      guest workflows, but those workflows are not currently available through this web
      client.
    </p>
    <p>
      If you allow Preferences storage, the selected light or dark theme is saved in browser
      storage under <code>{{ THEME_PREFERENCE_STORAGE_KEY }}</code>. Opting out removes the
      saved choice.
    </p>
    <p>
      The contact form is for preparing a message only. Do not include passwords, full grade
      records, government identifiers, or other unnecessary sensitive information.
    </p>

    <h2>3. Features and Academic Calculations</h2>
    <p>
      The product specifications describe terms, subjects and units, midterm and final
      grades, weighted subject results, GWA, target-grade planning, tasks, deadlines, exams,
      quizzes, and Pomodoro or stopwatch sessions. The website's feature illustrations use
      sample values; they are not records entered by a visitor or calculations of a
      visitor's grades.
    </p>
    <p>
      The documented grading model uses the Philippine 1.00–5.00 scale, subject units,
      weighted midterm/final grades, and INC/DRP handling. These documented rules may not
      match every institution. Any product calculation is an estimate based on its
      configured inputs and assumptions; official university grades and policies prevail.
    </p>
    <CfAlert tone="warning" title="Academic planning disclaimer">
      <p>
        Akadi does not guarantee passing grades, scholarships, eligibility, graduation, or
        any other academic outcome. Verify grades, standing, and requirements with your
        university.
      </p>
    </CfAlert>

    <h2>4. User Responsibilities and Acceptable Use</h2>
    <p>
      You are responsible for information you choose to include in a message you send to
      Akadi. Do not use the website to attempt unauthorized access to systems or records,
      interfere with the service, or submit unlawful or abusive content.
    </p>

    <h2>5. Your Data and Intellectual Property</h2>
    <p>
      The website's contact form does not transmit or store the information entered into it;
      it prepares a message for you to copy. If you send that message through your email
      provider, the message is then handled by the email services you use.
    </p>
    <p>
      Project specifications describe academic records and their API/database handling.
      This website does not expose those record-entry or synchronization features.
      The published project materials describe product and API behavior, not a separate
      license for using Akadi's name, branding, or software. This page does not create one.
    </p>

    <h2>6. Privacy and Data Protection</h2>
    <p>
      The <NuxtLink to="/privacy">Privacy Policy</NuxtLink>,
      <NuxtLink to="/cookies">Cookies Policy</NuxtLink>, and
      <NuxtLink to="/data-deletion">Data Deletion</NuxtLink> page describe active website
      storage, the contact form, API-defined data, and documented deletion behavior. They
      distinguish features available on this website from features specified for other or
      future clients.
    </p>

    <h2>7. Availability and Changes</h2>
    <p>
      The landing page and legal pages are configured for static prerendering. Any server
      functions configured for the Vercel deployment have a 10-second maximum duration.
      These deployment settings do not guarantee uninterrupted availability. Website
      content and features may change as the project develops.
    </p>

    <h2>8. Disclaimers and Limitation of Liability</h2>
    <p>
      The website's sample grades and GWA are illustrative and are not an official academic
      record. Product calculations described in the specifications are planning estimates,
      not a substitute for checking with your institution. No statement on this page
      removes rights or protections that may apply under law.
    </p>

    <h2>9. Suspension, Termination, and Account Deletion</h2>
    <p>
      This web client does not provide user accounts to suspend or terminate. The API and
      database specifications document account deletion behavior for account-backed
      records. Current request instructions are on the
      <NuxtLink to="/data-deletion">Data Deletion</NuxtLink> page; the described backend
      deletion flow is not a self-service account feature in this web client.
    </p>

    <h2>10. Changes to These Terms</h2>
    <p>
      The effective date is supplied by the public compliance configuration. These terms
      should be reviewed when website features, browser storage, server-record definitions,
      deletion behavior, or providers change.
    </p>

    <h2>11. Governing Law and Disputes</h2>
    <p>
      The repository and product specifications do not define a governing-law clause or a
      dispute-resolution process for this website. This page therefore does not state a
      specific jurisdiction or promise a particular dispute process.
    </p>

    <h2>12. Contact</h2>
    <p>
      For questions about these terms, contact {{ identity.companyName }} at
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>, or use
      the <NuxtLink to="/contact">contact page</NuxtLink> to prepare an email draft. The
      form does not send it automatically.
    </p>
  </div>
</template>
