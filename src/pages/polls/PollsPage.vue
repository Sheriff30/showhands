<script setup lang="ts">
import { Hand, MonitorPlay, Plus } from '@lucide/vue';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { RouterLink } from 'vue-router';

import LoadFailed from '@/components/shared/LoadFailed.vue';
import PageHeader from '@/components/shared/PageHeader.vue';
import PollResults from '@/components/shared/PollResults.vue';
import { AppButton, AppEmpty, AppSkeleton } from '@/components/ui';
import { usePolls } from '@/composables/usePolls';

import PollDialog from './PollDialog.vue';

const { t } = useI18n();
const { data: polls, isError, refetch } = usePolls();
const isAsking = ref(false);
</script>

<template>
  <div class="flex flex-col gap-8">
    <PageHeader :title="t('nav.polls')" :description="t('polls.text')">
      <AppButton @click="isAsking = true">
        <Plus aria-hidden="true" />
        {{ t('polls.add') }}
      </AppButton>
    </PageHeader>
    <LoadFailed v-if="isError" @retry="refetch()" />
    <div v-else-if="!polls" class="grid gap-6 md:grid-cols-2">
      <AppSkeleton v-for="card in 4" :key="card" class="h-80 rounded-lg" />
    </div>
    <AppEmpty
      v-else-if="polls.length === 0"
      :icon="Hand"
      :title="t('polls.emptyTitle')"
      :description="t('polls.emptyText')"
    >
      <AppButton @click="isAsking = true">{{ t('polls.add') }}</AppButton>
    </AppEmpty>
    <ul v-else class="grid gap-6 md:grid-cols-2">
      <li v-for="poll in polls" :key="poll.id" class="flex flex-col gap-5 rounded-lg bg-surface p-6">
        <div class="flex items-start justify-between gap-4">
          <h2 class="text-xl font-extrabold text-balance break-words text-fg">
            <bdi>{{ poll.question }}</bdi>
          </h2>
          <span class="shrink-0 rounded-md bg-surface-sunken px-2 py-1 font-mono text-sm font-semibold text-fg">{{
            poll.code
          }}</span>
        </div>
        <div class="h-56 overflow-hidden text-[0.6em]"><PollResults :poll="poll" class="poll-small" /></div>
        <div class="flex items-center justify-between gap-3">
          <p class="text-sm text-fg-muted">
            {{ t('polls.people', poll.people) }}<template v-if="!poll.isOpen">, {{ t('polls.closed') }}</template>
          </p>
          <AppButton as-child>
            <RouterLink :to="{ name: 'poll', params: { id: poll.id } }">
              <MonitorPlay aria-hidden="true" />
              {{ t('polls.show') }}
            </RouterLink>
          </AppButton>
        </div>
      </li>
    </ul>
    <PollDialog v-model:open="isAsking" />
  </div>
</template>
