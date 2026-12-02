<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

interface Props {
  open: boolean
  title: string
  titleId?: string
}

const props = withDefaults(defineProps<Props>(), {
  titleId: 'cf-modal-title',
})

const emit = defineEmits<{
  close: []
}>()

function onKeydown(event: KeyboardEvent) {
  if (props.open && event.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div
    v-if="open"
    class="cf-modal-backdrop"
    role="presentation"
    @click.self="emit('close')"
  >
    <div
      class="cf-modal"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="titleId"
    >
      <header class="cf-modal__header">
        <h2 :id="titleId" class="cf-modal__title">{{ title }}</h2>
        <button
          type="button"
          class="cf-modal__close"
          aria-label="Close dialog"
          @click="emit('close')"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 5L15 15M15 5L5 15"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </header>

      <div class="cf-modal__body">
        <slot />
      </div>

      <footer v-if="$slots.footer" class="cf-modal__footer">
        <slot name="footer" />
      </footer>
    </div>
  </div>
</template>

<style scoped>
.cf-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--cf-z-modal);
  background-color: var(--cf-color-backdrop);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--cf-space-4);
}

.cf-modal {
  width: 100%;
  max-width: 36rem;
  max-height: 90vh;
  overflow-y: auto;
  background-color: var(--cf-color-surface);
  border: 1px solid var(--cf-color-border);
  border-radius: var(--cf-radius-lg);
  box-shadow: var(--cf-shadow-lg);
}

.cf-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cf-space-4);
  padding: var(--cf-space-5) var(--cf-space-6);
  border-bottom: 1px solid var(--cf-color-border);
}

.cf-modal__title {
  margin: 0;
  font-size: var(--cf-text-xl);
}

.cf-modal__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--cf-color-border);
  border-radius: var(--cf-radius-md);
  background-color: var(--cf-color-surface);
  color: var(--cf-color-text);
  cursor: pointer;
}

.cf-modal__close:hover {
  background-color: var(--cf-color-surface-subtle);
}

.cf-modal__body {
  padding: var(--cf-space-6);
}

.cf-modal__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--cf-space-3);
  padding: var(--cf-space-4) var(--cf-space-6);
  border-top: 1px solid var(--cf-color-border);
  background-color: var(--cf-color-surface-subtle);
}
</style>
