<script setup lang="ts">
import { computed, resolveComponent } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  to?: string
  href?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
})

const componentTag = computed(() => {
  if (props.to) {
    return resolveComponent('NuxtLink')
  }
  if (props.href) {
    return 'a'
  }
  return 'button'
})

const componentAttrs = computed(() => {
  if (props.to) {
    return { to: props.to }
  }
  if (props.href) {
    return { href: props.href }
  }
  return { type: props.type, disabled: props.disabled }
})
</script>

<template>
  <component
    :is="componentTag"
    v-bind="componentAttrs"
    class="cf-button"
    :class="[`cf-button--${variant}`, `cf-button--${size}`]"
  >
    <slot />
  </component>
</template>

<style scoped>
.cf-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--cf-space-2);
  font-family: var(--cf-font-sans);
  font-weight: var(--cf-weight-semibold);
  line-height: 1.2;
  text-decoration: none;
  border-radius: var(--cf-radius-md);
  border: 1px solid transparent;
  cursor: pointer;
  transition: background-color var(--cf-transition-fast), border-color var(--cf-transition-fast),
    color var(--cf-transition-fast);
}

.cf-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.cf-button--sm {
  min-height: 2rem;
  padding: var(--cf-space-1) var(--cf-space-3);
  font-size: var(--cf-text-sm);
}

.cf-button--md {
  min-height: 2.5rem;
  padding: var(--cf-space-2) var(--cf-space-4);
  font-size: var(--cf-text-sm);
}

.cf-button--lg {
  min-height: 2.875rem;
  padding: var(--cf-space-3) var(--cf-space-6);
  font-size: var(--cf-text-base);
}

.cf-button--primary {
  background-color: var(--cf-color-accent);
  color: var(--cf-color-text-inverse);
}

.cf-button--primary:hover:not(:disabled) {
  background-color: var(--cf-color-accent-hover);
  color: var(--cf-color-text-inverse);
}

.cf-button--secondary {
  background-color: var(--cf-color-secondary);
  color: var(--cf-color-text-inverse);
}

.cf-button--secondary:hover:not(:disabled) {
  background-color: var(--cf-color-secondary-hover);
  color: var(--cf-color-text-inverse);
}

.cf-button--outline {
  background-color: var(--cf-color-surface);
  color: var(--cf-color-text);
  border-color: var(--cf-color-border-strong);
}

.cf-button--outline:hover:not(:disabled) {
  background-color: var(--cf-color-surface-subtle);
  color: var(--cf-color-text);
}

.cf-button--ghost {
  background-color: transparent;
  color: var(--cf-color-text);
}

.cf-button--ghost:hover:not(:disabled) {
  background-color: var(--cf-color-surface-subtle);
  color: var(--cf-color-text);
}

.cf-button--danger {
  background-color: var(--cf-color-danger);
  color: var(--cf-color-text-inverse);
}

.cf-button--danger:hover:not(:disabled) {
  background-color: var(--cf-color-danger-hover);
  color: var(--cf-color-text-inverse);
}
</style>
