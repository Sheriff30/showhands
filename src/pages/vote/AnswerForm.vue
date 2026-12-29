<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import type { Poll } from '@/api/polls';
import { AppButton, AppInput } from '@/components/ui';

type Props = { poll: Poll; isSending: boolean };

const { poll, isSending } = defineProps<Props>();
const emit = defineEmits<{ send: [answers: string[]] }>();

const COLOURS = ['bg-chart-2', 'bg-chart-3', 'bg-chart-4', 'bg-chart-5', 'bg-chart-6', 'bg-chart-1'];

const { t } = useI18n();
const chosen = ref<string[]>([]);
const words = ref(['', '', '']);
const answers = computed(() =>
  poll.kind === 'words' ? words.value.map((word) => word.trim()).filter(Boolean) : chosen.value,
);

/** One is enough: pressing it is the answer. */
const isAtOnce = computed(() => poll.kind === 'scale' || (poll.kind === 'choice' && !poll.isMany));
const handleChoose = (answer: string) => {
  if (isAtOnce.value) return emit('send', [answer]);
  chosen.value = chosen.value.includes(answer)
    ? chosen.value.filter((each) => each !== answer)
    : [...chosen.value, answer];
};
const handleSend = () => {
  if (answers.value.length) emit('send', answers.value);
};
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="handleSend">
    <div v-if="poll.kind === 'scale'" class="flex flex-col gap-3">
      <div class="grid grid-cols-5 gap-2">
        <button
          v-for="score in 5"
          :key="score"
          type="button"
          :disabled="isSending"
          class="h-20 cursor-pointer rounded-lg text-3xl font-extrabold text-surface focus-ring transition-transform active:scale-95 disabled:opacity-60"
          :class="COLOURS[score - 1]"
          @click="handleChoose(String(score))"
        >
          {{ score }}
        </button>
      </div>
      <p class="flex justify-between text-sm font-medium text-fg">
        <span>{{ t('vote.least') }}</span>
        <span>{{ t('vote.most') }}</span>
      </p>
    </div>
    <ul v-else-if="poll.kind === 'choice'" class="flex flex-col gap-3">
      <li v-for="(option, index) in poll.options" :key="index">
        <button
          type="button"
          dir="auto"
          :disabled="isSending"
          :aria-pressed="poll.isMany ? chosen.includes(String(index)) : undefined"
          class="min-h-16 w-full cursor-pointer rounded-lg px-5 py-3 text-start text-xl font-bold break-words text-surface focus-ring outline-4 outline-offset-2 outline-transparent transition-transform active:scale-[0.98] disabled:opacity-60 aria-pressed:outline-fg"
          :class="COLOURS[index]"
          @click="handleChoose(String(index))"
        >
          {{ option }}
        </button>
      </li>
    </ul>
    <template v-else>
      <AppInput
        v-for="(_, index) in words"
        :key="index"
        v-model="words[index]"
        maxlength="30"
        dir="auto"
        autocomplete="off"
        class="h-14 text-lg"
        :aria-label="t('vote.word', { n: index + 1 })"
        :placeholder="t('vote.word', { n: index + 1 })"
      />
    </template>
    <AppButton
      v-if="!isAtOnce"
      type="submit"
      size="lg"
      class="h-14 text-lg"
      :is-loading="isSending"
      :is-disabled="!answers.length"
    >
      {{ t('vote.send') }}
    </AppButton>
    <p class="text-sm text-fg">{{ t('vote.nobody') }}</p>
  </form>
</template>
