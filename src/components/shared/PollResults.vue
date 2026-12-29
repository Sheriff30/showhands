<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import type { Poll } from '@/api/polls';
import RaisedArm from '@/components/shared/RaisedArm.vue';
import { averageOf, cloudOf, rowsOf } from '@/lib/results';

type Props = { poll: Poll };

const { poll } = defineProps<Props>();

const COLOURS = ['text-chart-2', 'text-chart-3', 'text-chart-4', 'text-chart-5', 'text-chart-6', 'text-chart-1'];

const { t, n } = useI18n();
const rows = computed(() => rowsOf(poll));
const highest = computed(() => Math.max(1, ...rows.value.map(({ count }) => count)));
const average = computed(() => (poll.kind === 'scale' ? averageOf(poll) : null));
const words = computed(() => cloudOf(poll.counts));
</script>

<template>
  <TransitionGroup
    v-if="poll.kind === 'words'"
    tag="ul"
    name="word"
    class="flex h-full flex-wrap content-center items-center justify-center gap-x-[0.6em] gap-y-1"
  >
    <li
      v-for="{ word, count, place, size } in words"
      :key="word"
      class="leading-tight font-extrabold break-all transition-[font-size] duration-500"
      :class="COLOURS[place % COLOURS.length]"
      :style="{ fontSize: `clamp(1rem, ${1.2 + size * 5}vw, ${1.25 + size * 5}rem)` }"
    >
      <bdi>{{ word }}</bdi>
      <span class="sr-only">{{ t('results.hands', count) }}</span>
    </li>
    <li v-if="words.length === 0" key="" class="text-lg text-fg-muted">{{ t('results.nobody') }}</li>
  </TransitionGroup>
  <div v-else class="flex h-full flex-col gap-3">
    <p v-if="average !== null" class="text-center text-lg text-fg">
      {{ t('results.average') }}
      <strong class="text-3xl font-extrabold tabular-nums">{{
        n(average, { maximumFractionDigits: 1, minimumFractionDigits: 1 })
      }}</strong>
    </p>
    <ul class="grid min-h-0 grow auto-cols-fr grid-flow-col gap-2 sm:gap-6">
      <li
        v-for="({ key, label, count, share }, index) in rows"
        :key="key"
        class="flex min-h-0 flex-col items-center gap-2"
      >
        <span class="flex min-h-0 w-full max-w-36 grow flex-col items-center" :class="COLOURS[index]">
          <RaisedArm :height="count / highest" />
        </span>
        <span class="text-xl font-extrabold text-fg tabular-nums sm:text-3xl">
          {{ poll.kind === 'choice' ? n(share, { style: 'percent', maximumFractionDigits: 0 }) : n(count) }}
        </span>
        <span
          class="line-clamp-3 min-h-10 text-center text-xs font-medium break-words text-fg sm:text-lg sm:leading-tight"
        >
          <bdi>{{ label }}</bdi>
          <span class="sr-only">{{ t('results.hands', count) }}</span>
        </span>
      </li>
    </ul>
  </div>
</template>
