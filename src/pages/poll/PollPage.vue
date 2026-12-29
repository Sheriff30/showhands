<script setup lang="ts">
import { ArrowLeft, Expand, Lock, LockOpen, RotateCcw, Trash2 } from '@lucide/vue';
import { computed, ref, useTemplateRef } from 'vue';
import { useI18n } from 'vue-i18n';
import { RouterLink, useRoute, useRouter } from 'vue-router';

import { pollsApi } from '@/api/polls';
import LoadFailed from '@/components/shared/LoadFailed.vue';
import PollResults from '@/components/shared/PollResults.vue';
import { AppButton, AppConfirm, AppEmpty, AppSkeleton } from '@/components/ui';
import { usePollChange, usePolls } from '@/composables/usePolls';
import { useTitle } from '@/composables/useTitle';
import { useToast } from '@/composables/useToast';

import QrCode from './QrCode.vue';

const { t } = useI18n();
const { toast } = useToast();
const router = useRouter();
const id = String(useRoute().params.id);
const { data: polls, isError, refetch } = usePolls(true);
const poll = computed(() => polls.value && (polls.value.find((each) => each.id === id) ?? null));
useTitle(() => poll.value?.question ?? t('nav.polls'));
const link = computed(() => `${window.location.origin}/${poll.value?.code}`);

const onError = () => toast(t('common.failed'), 'danger');
const { mutate: setOpen } = usePollChange(pollsApi.setOpen);
const { mutate: clear, isPending: isClearing } = usePollChange(pollsApi.clear);
const { mutate: remove, isPending: isRemoving } = usePollChange(pollsApi.remove);
const asking = ref<'clear' | 'remove'>('clear');
const isAsking = ref(false);
const handleAsk = (what: 'clear' | 'remove') => {
  asking.value = what;
  isAsking.value = true;
};
const handleConfirm = () => {
  if (asking.value === 'remove') return remove(id, { onSuccess: () => void router.push({ name: 'polls' }), onError });
  clear(id, { onError, onSettled: () => (isAsking.value = false) });
};

const stage = useTemplateRef('stage');
const canExpand = document.fullscreenEnabled;
const handleExpand = () => stage.value?.requestFullscreen().catch(onError);
</script>

<template>
  <div class="flex flex-col gap-5">
    <LoadFailed v-if="isError && !polls" @retry="refetch()" />
    <AppSkeleton v-else-if="poll === undefined" class="h-[70vh] rounded-lg" />
    <AppEmpty v-else-if="poll === null" :title="t('poll.goneTitle')" />
    <template v-else>
      <div class="flex flex-wrap items-center gap-1">
        <RouterLink
          :to="{ name: 'polls' }"
          class="me-auto flex items-center gap-1.5 rounded-sm text-sm text-fg focus-ring"
        >
          <ArrowLeft aria-hidden="true" class="size-4 rtl:-scale-x-100" />
          {{ t('nav.polls') }}
        </RouterLink>
        <AppButton variant="ghost" @click="setOpen({ poll: id, isOpen: !poll.isOpen }, { onError })">
          <component :is="poll.isOpen ? Lock : LockOpen" aria-hidden="true" />
          {{ t(poll.isOpen ? 'poll.close' : 'poll.reopen') }}
        </AppButton>
        <AppButton variant="ghost" size="icon" :aria-label="t('poll.clear')" @click="handleAsk('clear')">
          <RotateCcw aria-hidden="true" />
        </AppButton>
        <AppButton variant="ghost" size="icon" :aria-label="t('poll.remove')" @click="handleAsk('remove')">
          <Trash2 aria-hidden="true" />
        </AppButton>
        <AppButton v-if="canExpand" class="ms-1" @click="handleExpand">
          <Expand aria-hidden="true" />
          {{ t('poll.expand') }}
        </AppButton>
      </div>
      <section ref="stage" class="flex min-h-[70vh] flex-col gap-8 rounded-lg bg-surface p-6 sm:p-10">
        <div class="flex flex-wrap items-start justify-between gap-6">
          <h1
            dir="auto"
            class="min-w-0 flex-[1_1_18rem] text-4xl font-extrabold text-balance break-words text-fg sm:text-5xl"
          >
            {{ poll.question }}
          </h1>
          <div v-if="poll.isOpen" class="flex items-center gap-4">
            <p class="text-end text-fg">
              <span class="block text-sm">{{ t('poll.join') }}</span>
              <a
                :href="link"
                target="_blank"
                dir="ltr"
                class="block rounded-sm font-medium underline underline-offset-4 focus-ring"
              >
                {{ link.replace(/^https?:\/\//, '').replace(/\/[^/]*$/, '') }}
              </a>
              <span class="font-mono text-3xl font-bold tracking-wider">{{ poll.code }}</span>
            </p>
            <QrCode :text="link" class="size-28" />
          </div>
          <p v-else class="flex items-center gap-2 rounded-md bg-fg px-3 py-2 font-semibold text-fg-inverse">
            <Lock aria-hidden="true" class="size-4" />
            {{ t('poll.closed') }}
          </p>
        </div>
        <div class="flex h-[42vh] min-h-72 flex-col"><PollResults :poll="poll" /></div>
        <p role="status" class="text-center text-fg-muted">{{ t('polls.people', poll.people) }}</p>
      </section>
      <AppConfirm
        v-model:open="isAsking"
        :title="t(`poll.${asking}Ask`)"
        :description="t(`poll.${asking}Text`)"
        :confirm-label="t(`poll.${asking}Do`)"
        :is-loading="isClearing || isRemoving"
        @confirm="handleConfirm"
      />
    </template>
  </div>
</template>
