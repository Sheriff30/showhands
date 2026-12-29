<script setup lang="ts">
import { cn } from '@/lib/cn';

import { FIELD } from './field';

type Props = { class?: string };

const { class: className } = defineProps<Props>();
const value = defineModel<string>({ default: '' });
</script>

<template>
  <textarea v-model="value" :class="cn(FIELD, 'h-24 resize-y py-2', className)" />
</template>
