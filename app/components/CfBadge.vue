<script setup lang="ts">
interface Props {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
}

withDefaults(defineProps<Props>(), {
  tone: 'neutral',
})
</script>

<template>
  <span class="cf-badge" :class="`cf-badge--${tone}`">
    <slot />
  </span>
</template>

<style scoped>
.cf-badge {
  display: inline-flex;
  align-items: center;
  padding: var(--cf-space-1) var(--cf-space-2);
  border-radius: var(--cf-radius-pill);
  font-size: var(--cf-text-xs);
  font-weight: var(--cf-weight-semibold);
  line-height: 1.2;
  border: 1px solid transparent;
  white-space: nowrap;
}

.cf-badge--neutral {
  background-color: var(--cf-color-surface-subtle);
  color: var(--cf-color-text);
  border-color: var(--cf-color-border);
}

.cf-badge--accent {
  background-color: var(--cf-color-accent-soft);
  color: var(--cf-color-accent-ink);
  border-color: var(--cf-color-border);
}

.cf-badge--success {
  background-color: var(--cf-color-success-soft);
  color: var(--cf-color-success);
  border-color: var(--cf-color-success-border);
}

.cf-badge--warning {
  background-color: var(--cf-color-warning-soft);
  color: var(--cf-color-warning);
  border-color: var(--cf-color-warning-border);
}

.cf-badge--danger {
  background-color: var(--cf-color-danger-soft);
  color: var(--cf-color-danger);
  border-color: var(--cf-color-danger-border);
}

.cf-badge--info {
  background-color: var(--cf-color-info-soft);
  color: var(--cf-color-info);
  border-color: var(--cf-color-info-border);
}
</style>
