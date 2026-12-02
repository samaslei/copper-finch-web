<script setup lang="ts">
interface Props {
  id: string
  label: string
  description?: string
  modelValue: boolean
  locked?: boolean
  statusLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  locked: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function onChange(event: Event) {
  if (props.locked) {
    return
  }
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
}
</script>

<template>
  <div class="cf-toggle">
    <div class="cf-toggle__copy">
      <div class="cf-toggle__heading">
        <label :for="id" class="cf-toggle__label">{{ label }}</label>
        <CfBadge v-if="statusLabel" :tone="locked ? 'success' : 'neutral'">
          {{ statusLabel }}
        </CfBadge>
      </div>
      <p v-if="description" class="cf-toggle__description">{{ description }}</p>
    </div>

    <label class="cf-toggle__control" :for="id">
      <input
        :id="id"
        type="checkbox"
        class="cf-toggle__input"
        :checked="modelValue"
        :disabled="locked"
        @change="onChange"
      />
      <span class="cf-toggle__track" aria-hidden="true">
        <span class="cf-toggle__thumb" />
      </span>
      <span class="cf-sr-only">Toggle {{ label }}</span>
    </label>
  </div>
</template>

<style scoped>
.cf-toggle {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--cf-space-4);
  padding: var(--cf-space-4);
  border: 1px solid var(--cf-color-border);
  border-radius: var(--cf-radius-md);
  background-color: var(--cf-color-surface);
}

.cf-toggle__heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--cf-space-2);
  margin-bottom: var(--cf-space-1);
}

.cf-toggle__label {
  font-weight: var(--cf-weight-semibold);
  font-size: var(--cf-text-base);
  color: var(--cf-color-text);
  cursor: pointer;
}

.cf-toggle__description {
  margin: 0;
  font-size: var(--cf-text-sm);
  color: var(--cf-color-text-muted);
}

.cf-toggle__control {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  cursor: pointer;
}

.cf-toggle__input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.cf-toggle__track {
  width: 2.75rem;
  height: 1.5rem;
  border-radius: var(--cf-radius-pill);
  background-color: var(--cf-color-border-strong);
  padding: 0.125rem;
  display: inline-flex;
  align-items: center;
  transition: background-color var(--cf-transition-fast);
}

.cf-toggle__thumb {
  width: 1.25rem;
  height: 1.25rem;
  border-radius: var(--cf-radius-pill);
  background-color: var(--cf-color-surface);
  box-shadow: var(--cf-shadow-sm);
  transition: transform var(--cf-transition-fast);
}

.cf-toggle__input:checked + .cf-toggle__track {
  background-color: var(--cf-color-accent);
}

.cf-toggle__input:checked + .cf-toggle__track .cf-toggle__thumb {
  transform: translateX(1.25rem);
}

.cf-toggle__input:disabled + .cf-toggle__track {
  background-color: var(--cf-color-secondary);
  opacity: 0.8;
  cursor: not-allowed;
}

.cf-toggle__input:focus-visible + .cf-toggle__track {
  box-shadow: var(--cf-shadow-focus);
}
</style>
