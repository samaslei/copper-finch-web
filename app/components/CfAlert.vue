<script setup lang="ts">
interface Props {
  tone?: 'info' | 'warning' | 'success' | 'danger'
  title?: string
}

withDefaults(defineProps<Props>(), {
  tone: 'info',
})
</script>

<template>
  <div class="cf-alert" :class="`cf-alert--${tone}`" role="note">
    <p v-if="title" class="cf-alert__title">{{ title }}</p>
    <div class="cf-alert__body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.cf-alert {
  padding: var(--cf-space-4);
  border-radius: var(--cf-radius-md);
  border: 1px solid transparent;
  margin-bottom: var(--cf-space-6);
  font-size: var(--cf-text-sm);
}

.cf-alert__title {
  margin: 0 0 var(--cf-space-1);
  font-weight: var(--cf-weight-bold);
}

.cf-alert__body :deep(p:last-child) {
  margin-bottom: 0;
}

.cf-alert--info {
  background-color: var(--cf-color-info-soft);
  color: var(--cf-color-info);
  border-color: var(--cf-color-info-border);
}

.cf-alert--warning {
  background-color: var(--cf-color-warning-soft);
  color: var(--cf-color-warning);
  border-color: var(--cf-color-warning-border);
}

.cf-alert--success {
  background-color: var(--cf-color-success-soft);
  color: var(--cf-color-success);
  border-color: var(--cf-color-success-border);
}

.cf-alert--danger {
  background-color: var(--cf-color-danger-soft);
  color: var(--cf-color-danger);
  border-color: var(--cf-color-danger-border);
}
</style>
