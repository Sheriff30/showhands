<script setup lang="ts">
type Props = {
  /** How high it goes, from 0 to 1. */
  height: number;
};

const { height } = defineProps<Props>();
</script>

<template>
  <!-- An arm: the sleeve grows, and the hand sits on top of it. -->
  <span aria-hidden="true" class="flex h-full w-full flex-col items-center">
    <span class="basis-0 arm-sleeve" :style="{ flexGrow: 1 - height }" />
    <svg viewBox="0 0 60 64" fill="currentColor" class="-mb-px w-[74%] shrink-0 arm-hand">
      <path d="M11 64V34a5 5 0 0 1 10 0V9a5 5 0 0 1 10 0V6a5 5 0 0 1 10 0v5a5 5 0 0 1 10 0v28c0 8-4 11-6 15v10z" />
      <path
        d="M31 12v17M41 13v17M21 34v7"
        class="stroke-canvas"
        fill="none"
        stroke-width="1.8"
        stroke-linecap="round"
        opacity=".55"
      />
    </svg>
    <span class="min-h-2 w-[58%] basis-0 bg-current arm-sleeve" :style="{ flexGrow: height }" />
  </span>
</template>
