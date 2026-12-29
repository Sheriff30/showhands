<script setup lang="ts">
import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogRoot,
  AlertDialogTitle,
} from 'reka-ui';
import { useI18n } from 'vue-i18n';

import AppButton from './AppButton.vue';

type Props = { title: string; description: string; confirmLabel: string; isLoading?: boolean };

const { title, description, confirmLabel, isLoading } = defineProps<Props>();
const isOpen = defineModel<boolean>('open', { default: false });
const emit = defineEmits<{ confirm: [] }>();

const { t } = useI18n();
</script>

<template>
  <AlertDialogRoot v-model:open="isOpen">
    <AlertDialogPortal>
      <AlertDialogOverlay
        class="fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in data-[state=open]:fade-in-0"
      />
      <AlertDialogContent
        class="fixed inset-x-4 top-1/2 z-50 mx-auto flex max-w-sm -translate-y-1/2 flex-col gap-5 rounded-lg bg-surface-raised p-6 shadow-overlay outline-none rule-top-section"
      >
        <div class="flex flex-col gap-1">
          <AlertDialogTitle class="text-md font-semibold break-words text-fg">{{ title }}</AlertDialogTitle>
          <AlertDialogDescription class="text-sm text-fg-muted">{{ description }}</AlertDialogDescription>
        </div>
        <div class="flex justify-end gap-2">
          <AlertDialogCancel as-child>
            <AppButton variant="outline">{{ t('common.cancel') }}</AppButton>
          </AlertDialogCancel>
          <AppButton variant="danger" :is-loading="isLoading" @click="emit('confirm')">{{ confirmLabel }}</AppButton>
        </div>
      </AlertDialogContent>
    </AlertDialogPortal>
  </AlertDialogRoot>
</template>
