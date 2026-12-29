<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import type { Poll } from '@/api/polls';
import PollResults from '@/components/shared/PollResults.vue';

/** Hands in the order they go up. */
const ORDER = [1, 0, 1, 2, 1, 0, 1, 1, 2, 0, 1, 2, 2, 1, 0, 1, 2, 1];

const { t } = useI18n();
const raised = ref(ORDER.length);
const poll = computed<Poll>(() => {
  const counts: Record<string, number> = {};
  for (const answer of ORDER.slice(0, raised.value)) counts[answer] = (counts[answer] ?? 0) + 1;
  return {
    id: '',
    code: '',
    kind: 'choice',
    question: t('landing.ask.question'),
    options: [t('landing.ask.a'), t('landing.ask.b'), t('landing.ask.c')],
    isMany: false,
    isOpen: true,
    people: raised.value,
    counts,
  };
});
let timer: ReturnType<typeof setInterval> | undefined;
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  raised.value = 0;
  timer = setInterval(() => (raised.value = (raised.value + 1) % (ORDER.length + 6)), 500);
});
onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <div aria-hidden="true" class="flex h-[28rem] flex-col gap-6 rounded-lg bg-canvas p-6 sm:p-8">
    <p class="text-2xl font-extrabold text-balance text-fg">{{ poll.question }}</p>
    <div class="min-h-0 grow"><PollResults :poll="poll" /></div>
  </div>
</template>
