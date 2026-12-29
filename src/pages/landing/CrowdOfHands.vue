<script setup lang="ts">
import RaisedArm from '@/components/shared/RaisedArm.vue';

const COLOURS = ['text-chart-2', 'text-chart-3', 'text-chart-4', 'text-chart-5', 'text-chart-6', 'text-fg'];
/** Two rows of arms, of every height, none quite like the next. */
const ARMS = Array.from({ length: 22 }, (_, index) => {
  const isBack = index % 2 === 0;
  return {
    left: `${index * 4.7 - 2}%`,
    height: `${(isBack ? 62 : 38) + ((index * 29) % 34)}%`,
    colour: COLOURS[(index * 5) % COLOURS.length],
    delay: `${120 + ((index * 53) % 11) * 70}ms`,
    isBack,
  };
});
</script>

<template>
  <div aria-hidden="true" class="h-[45%] overflow-hidden lg:h-[48%]">
    <span
      v-for="(arm, index) in ARMS"
      :key="index"
      class="absolute bottom-0 w-[13%] arm-rise sm:w-[8.5%]"
      :class="[arm.colour, arm.isBack ? 'z-0' : 'z-1', index % 3 === 2 && 'max-sm:hidden']"
      :style="{ insetInlineStart: arm.left, height: arm.height, animationDelay: arm.delay }"
    >
      <RaisedArm :height="1" />
    </span>
  </div>
</template>
