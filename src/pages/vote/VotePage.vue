<script setup lang="ts">
import { useMutation, useQuery } from '@tanstack/vue-query';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { RouterLink, useRoute } from 'vue-router';

import { pollsApi } from '@/api/polls';
import AppLogo from '@/components/shared/AppLogo.vue';
import LanguageToggle from '@/components/shared/LanguageToggle.vue';
import LoadFailed from '@/components/shared/LoadFailed.vue';
import PollResults from '@/components/shared/PollResults.vue';
import { AppAlert, AppButton, AppSkeleton } from '@/components/ui';
import { LIVE_MS } from '@/composables/usePolls';
import { useTitle } from '@/composables/useTitle';
import { voterId } from '@/lib/voter';
import CodeForm from '@/pages/landing/CodeForm.vue';

import AnswerForm from './AnswerForm.vue';

const { t } = useI18n();
const route = useRoute();
const code = computed(() => String(route.params.code));
const voter = voterId();
const {
  data: poll,
  isPending,
  isError,
  refetch,
} = useQuery({
  queryKey: ['ballot', code],
  queryFn: () => pollsApi.ballot(code.value, voter),
  staleTime: 0,
  // Results move only for those who have answered.
  refetchInterval: ({ state }) => (state.data?.mine.length || state.data?.isOpen === false ? LIVE_MS : false),
});
useTitle(() => poll.value?.question ?? t('app.name'));

const {
  mutate: answer,
  isPending: isSending,
  error,
} = useMutation({
  mutationFn: (answers: string[]) => pollsApi.answer({ code: code.value, voter, answers }),
  onSettled: () => refetch(),
});
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <header class="mx-auto flex w-full max-w-2xl items-center justify-between p-4">
      <RouterLink :to="{ name: 'landing' }" class="rounded-md focus-ring"><AppLogo /></RouterLink>
      <LanguageToggle />
    </header>
    <main class="mx-auto flex w-full max-w-2xl grow flex-col gap-6 px-4 pt-6 pb-12">
      <LoadFailed v-if="isError && !poll" @retry="refetch()" />
      <AppSkeleton v-else-if="isPending" class="h-80 rounded-lg" />
      <section v-else-if="!poll" class="flex flex-col gap-4">
        <h1 class="text-3xl font-extrabold text-fg">{{ t('vote.goneTitle') }}</h1>
        <p class="text-fg">{{ t('vote.goneText') }}</p>
        <CodeForm />
      </section>
      <template v-else>
        <h1 dir="auto" class="text-4xl font-extrabold text-balance break-words text-fg">{{ poll.question }}</h1>
        <AppAlert v-if="error && poll.isOpen" tone="danger">{{ t('common.failed') }}</AppAlert>
        <AnswerForm
          v-if="poll.isOpen && !poll.mine.length"
          :poll="poll"
          :is-sending="isSending"
          @send="(answers) => answer(answers)"
        />
        <section v-else class="flex flex-col gap-5 rounded-lg bg-surface p-5 sm:p-8">
          <h2 class="text-lg font-bold text-fg">{{ t(poll.isOpen ? 'vote.thanks' : 'vote.closed') }}</h2>
          <div class="flex h-80 flex-col"><PollResults :poll="poll" /></div>
          <div class="flex items-center justify-between gap-3">
            <p class="text-sm text-fg-muted">{{ t('polls.people', poll.people) }}</p>
            <AppButton v-if="poll.isOpen" variant="outline" :is-loading="isSending" @click="answer([])">{{
              t('vote.change')
            }}</AppButton>
          </div>
        </section>
      </template>
    </main>
  </div>
</template>
