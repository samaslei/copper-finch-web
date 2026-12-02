<script setup lang="ts">
interface Props {
  subtle?: boolean
  padding?: 'compact' | 'normal'
}

withDefaults(defineProps<Props>(), {
  subtle: false,
  padding: 'normal',
})
</script>

<template>
  <section
    class="cf-card"
    :class="{
      'cf-card--subtle': subtle,
      'cf-card--compact': padding === 'compact',
    }"
  >
    <header v-if="$slots.header" class="cf-card__header">
      <slot name="header" />
    </header>
    <div class="cf-card__body">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="cf-card__footer">
      <slot name="footer" />
    </footer>
  </section>
</template>

<style scoped>
.cf-card {
  background-color: var(--cf-color-surface);
  border: 1px solid var(--cf-color-border);
  border-radius: var(--cf-radius-lg);
  box-shadow: var(--cf-shadow-sm);
  padding: var(--cf-space-6);
}

.cf-card--subtle {
  background-color: var(--cf-color-surface-subtle);
  box-shadow: none;
}

.cf-card--compact {
  padding: var(--cf-space-5);
}

.cf-card__header {
  margin-bottom: var(--cf-space-4);
}

.cf-card__footer {
  margin-top: var(--cf-space-4);
  padding-top: var(--cf-space-4);
  border-top: 1px solid var(--cf-color-border);
}
</style>
