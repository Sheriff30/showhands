<script setup lang="ts">
import { computed, useId } from 'vue';

type Props = { label: string; hint?: string; error?: string; isRequired?: boolean };

const { label, hint, error, isRequired } = defineProps<Props>();
defineSlots<{
  /** Bind these to the control, so its label, hint and problem are read with it. */
  default(control: {
    id: string;
    'aria-invalid': boolean | undefined;
    'aria-describedby': string | undefined;
    'aria-required': boolean | undefined;
  }): unknown;
}>();

const id = useId();
const control = computed(() => ({
  id,
  'aria-invalid': !!error || undefined,
  'aria-describedby': error || hint ? `${id}-note` : undefined,
  'aria-required': isRequired || undefined,
}));
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label :for="id" class="text-sm font-medium text-fg">
      {{ label }}
      <span v-if="isRequired" aria-hidden="true" class="text-danger">*</span>
    </label>
    <slot v-bind="control" />
    <p v-if="error" :id="`${id}-note`" role="alert" class="text-xs text-danger">{{ error }}</p>
    <p v-else-if="hint" :id="`${id}-note`" class="text-xs text-fg-muted">{{ hint }}</p>
  </div>
</template>
