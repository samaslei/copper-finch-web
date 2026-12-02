<script setup lang="ts">
import { ref, watch } from 'vue'
import { COOKIE_CATEGORIES } from '~/data/compliance'
import { COOKIE_CONSENT_STORAGE_KEY } from '~/utils/cookieConsent'

const {
  consent,
  isManageModalOpen,
  acceptAllCookies,
  rejectNonEssentialCookies,
  saveCustomCookiePreferences,
  closeManageModal,
} = useCookieConsent()

const preferencesEnabled = ref(false)
const analyticsEnabled = ref(false)

watch(
  [isManageModalOpen, consent],
  ([open]) => {
    if (open) {
      preferencesEnabled.value = consent.value?.preferences ?? false
      analyticsEnabled.value = consent.value?.analytics ?? false
    }
  },
  { immediate: true },
)

function getToggleValue(categoryId: 'necessary' | 'preferences' | 'analytics'): boolean {
  if (categoryId === 'necessary') {
    return true
  }
  if (categoryId === 'preferences') {
    return preferencesEnabled.value
  }
  return analyticsEnabled.value
}

function setToggleValue(
  categoryId: 'necessary' | 'preferences' | 'analytics',
  nextValue: boolean,
) {
  if (categoryId === 'preferences') {
    preferencesEnabled.value = nextValue
  } else if (categoryId === 'analytics') {
    analyticsEnabled.value = nextValue
  }
}

async function onSaveCustom() {
  await saveCustomCookiePreferences({
    preferences: preferencesEnabled.value,
    analytics: analyticsEnabled.value,
  })
}
</script>

<template>
  <CfModal
    :open="isManageModalOpen"
    title="Manage Cookies &amp; Browser Storage"
    title-id="manage-cookies-title"
    @close="closeManageModal"
  >
    <p class="manage-cookies__intro">
      Choose which optional browser storage categories you allow. Your choice is saved
      locally in <code>{{ COOKIE_CONSENT_STORAGE_KEY }}</code> because backend
      <code>cookie_consent</code> persistence is not active yet.
    </p>

    <div class="manage-cookies__list">
      <CfToggle
        v-for="category in COOKIE_CATEGORIES"
        :id="`cookie-toggle-${category.id}`"
        :key="category.id"
        :label="category.title"
        :description="category.description"
        :locked="category.locked"
        :status-label="category.statusLabel"
        :model-value="getToggleValue(category.id)"
        @update:model-value="setToggleValue(category.id, $event)"
      />
    </div>

    <p v-if="consent" class="manage-cookies__status">
      Current saved decision: <strong>{{ consent.decision }}</strong> (policy version
      <code>{{ consent.version }}</code>, updated {{ consent.updatedAt }}).
    </p>

    <template #footer>
      <CfButton variant="outline" size="sm" @click="rejectNonEssentialCookies">
        Essential only
      </CfButton>
      <CfButton variant="outline" size="sm" @click="acceptAllCookies">
        Accept all
      </CfButton>
      <CfButton variant="primary" size="sm" @click="onSaveCustom">
        Save preferences
      </CfButton>
    </template>
  </CfModal>
</template>

<style scoped>
.manage-cookies__intro {
  font-size: var(--cf-text-sm);
  color: var(--cf-color-text-muted);
  margin-bottom: var(--cf-space-4);
}

.manage-cookies__list {
  display: flex;
  flex-direction: column;
  gap: var(--cf-space-3);
}

.manage-cookies__status {
  margin: var(--cf-space-4) 0 0;
  font-size: var(--cf-text-xs);
  color: var(--cf-color-text-muted);
}
</style>
