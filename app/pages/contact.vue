<script setup lang="ts">
import { ref } from 'vue'

import { getComplianceIdentity } from '~/data/compliance'

definePageMeta({ layout: 'compliance' })

const identity = getComplianceIdentity()
const status = ref('')
const preparedMessage = ref('')

useHead({ title: 'Contact Akadi' })

async function onSubmit(event: Event) {
  const form = event.currentTarget
  if (!(form instanceof HTMLFormElement)) {
    throw new TypeError('Contact form submit event did not originate from a form.')
  }

  const data = new FormData(form)
  const message = [
    `Name: ${String(data.get('name') ?? '')}`,
    `Email: ${String(data.get('email') ?? '')}`,
    `Topic: ${String(data.get('topic') ?? '')}`,
    '',
    String(data.get('message') ?? ''),
  ].join('\n')
  preparedMessage.value = message

  if (!navigator.clipboard?.writeText) {
    status.value = 'Clipboard access is unavailable. Copy the prepared message below and email it to Akadi.'
    return
  }

  try {
    await navigator.clipboard.writeText(message)
    status.value = 'Message copied to your clipboard. Paste it into an email to send it to Akadi.'
  } catch (error) {
    if (!(error instanceof DOMException)) {
      throw error
    }
    status.value = 'Clipboard access was blocked. Copy the prepared message below and email it to Akadi.'
  }
}
</script>

<template>
  <div>
    <span class="eyebrow">We&rsquo;d love to hear from you</span>
    <h1>Contact Us</h1>
    <p class="lead">
      Questions, feedback, technical issues, or privacy requests? Contact the Akadi team.
    </p>

    <div class="panel">
      <h2>Get in touch</h2>
      <p>
        Use the form to prepare a message. Please do not include passwords, full grade
        records, government identifiers, or other unnecessary sensitive information.
      </p>
      <form @submit.prevent="onSubmit">
        <div class="formrow">
          <div>
            <label for="name">Your name</label>
            <input id="name" name="name" autocomplete="name" required>
          </div>
          <div>
            <label for="email">Email address</label>
            <input id="email" name="email" type="email" autocomplete="email" required>
          </div>
        </div>

        <label for="topic">What is this about?</label>
        <select id="topic" name="topic">
          <option>General question</option>
          <option>Feedback or suggestion</option>
          <option>Technical issue</option>
          <option>Privacy or account request</option>
          <option>Access or correction request</option>
          <option>Data deletion request</option>
        </select>

        <label for="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="6"
          placeholder="Tell us how we can help..."
          required
        ></textarea>

        <p class="form-note">
          This form is not connected to an email service. Submitting prepares a message and
          attempts to copy it to your clipboard; it does not send the message to Akadi.
          Clipboard-blocked messages remain available below for manual copying.
        </p>
        <button class="btn" type="submit">Prepare message</button>
        <p v-if="status" role="status" aria-live="polite">{{ status }}</p>
        <label v-if="preparedMessage" for="prepared-message">Prepared message</label>
        <textarea
          v-if="preparedMessage"
          id="prepared-message"
          class="prepared-message"
          :value="preparedMessage"
          aria-label="Prepared message for copying"
          rows="6"
          readonly
        ></textarea>
      </form>
    </div>

    <h2>Privacy and account requests</h2>
    <p>
      You may prepare a request concerning access, correction, objection, withdrawal of
      consent, data portability where applicable, or account deletion. Because this form
      does not transmit messages, send the prepared message to
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>.
    </p>

    <h2>Contact details</h2>
    <p><strong>Team:</strong> Akadi</p>
    <p>
      <strong>Official support email:</strong>
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>
    </p>
    <p><strong>Location:</strong> Baybay City, Leyte</p>
    <div class="note">
      Do not send passwords or unnecessary sensitive academic information through this page.
    </div>
  </div>
</template>
