<script setup lang="ts">
import { CircleAlert, CircleCheck, Info, X } from '@lucide/vue';
import { ToastClose, ToastProvider, ToastRoot, ToastTitle, ToastViewport } from 'reka-ui';
import { useI18n } from 'vue-i18n';

import { useLanguage } from '@/composables/useLanguage';
import { useToast } from '@/composables/useToast';

const ICONS = { success: CircleCheck, danger: CircleAlert, info: Info } as const;
const TONES = { success: 'text-success', danger: 'text-danger', info: 'text-info' } as const;

const { t } = useI18n();
const { direction } = useLanguage();
const { toasts, dismiss } = useToast();
</script>

<template>
  <ToastProvider :label="t('common.notification')" :swipe-direction="direction === 'rtl' ? 'left' : 'right'">
    <ToastRoot
      v-for="{ id, title, tone } in toasts"
      :key="id"
      :type="tone === 'danger' ? 'foreground' : 'background'"
      class="relative flex items-start gap-2.5 rounded-lg bg-surface-raised p-3 shadow-overlay data-[state=open]:animate-in data-[state=open]:fade-in-0"
      @update:open="(isOpen) => !isOpen && dismiss(id)"
    >
      <component :is="ICONS[tone]" aria-hidden="true" class="mt-0.5 size-4 shrink-0" :class="TONES[tone]" />
      <ToastTitle class="grow text-sm font-medium text-fg">{{ title }}</ToastTitle>
      <ToastClose
        :aria-label="t('common.close')"
        class="-m-1 cursor-pointer rounded-md p-1 text-fg-muted focus-ring hover:text-fg"
      >
        <X aria-hidden="true" class="size-4" />
      </ToastClose>
    </ToastRoot>
    <ToastViewport class="fixed end-0 top-0 z-100 flex w-full max-w-sm flex-col gap-2 p-4 outline-none" />
  </ToastProvider>
</template>
