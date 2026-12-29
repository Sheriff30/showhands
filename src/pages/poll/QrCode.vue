<script setup lang="ts">
import { encode } from 'uqr';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

type Props = { text: string };

const { text } = defineProps<Props>();
const { t } = useI18n();
const code = computed(() => encode(text, { border: 1 }));
const path = computed(() =>
  code.value.data.flatMap((row, y) => row.flatMap((on, x) => (on ? [`M${x} ${y}h1v1h-1z`] : []))).join(''),
);
</script>

<template>
  <!-- Always dark on white: that is what cameras look for. -->
  <svg
    role="img"
    :aria-label="t('poll.qr')"
    :viewBox="`0 0 ${code.size} ${code.size}`"
    shape-rendering="crispEdges"
    class="rounded-md qr"
  >
    <path :d="path" />
  </svg>
</template>
