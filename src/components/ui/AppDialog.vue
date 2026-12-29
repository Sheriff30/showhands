<script setup lang="ts">
import { X } from '@lucide/vue';
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from 'reka-ui';
import { useI18n } from 'vue-i18n';

type Props = { title: string; description?: string };

const { title, description } = defineProps<Props>();
const isOpen = defineModel<boolean>('open', { default: false });
defineSlots<{ trigger?(): unknown; default(): unknown }>();

const { t } = useI18n();
</script>

<template>
  <DialogRoot v-model:open="isOpen">
    <DialogTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" />
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay
        class="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-overlay p-4 data-[state=open]:animate-in data-[state=open]:fade-in-0"
      >
        <DialogContent
          class="relative flex w-full max-w-md flex-col gap-5 rounded-lg bg-surface-raised p-6 shadow-overlay outline-none rule-top-section"
          v-bind="description ? {} : { 'aria-describedby': undefined }"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex flex-col gap-1">
              <DialogTitle class="text-md font-semibold text-fg">{{ title }}</DialogTitle>
              <DialogDescription v-if="description" class="text-sm text-fg-muted">{{ description }}</DialogDescription>
            </div>
            <DialogClose
              :aria-label="t('common.close')"
              class="-m-1 cursor-pointer rounded-md p-1 text-fg-muted focus-ring hover:text-fg"
            >
              <X aria-hidden="true" class="size-4" />
            </DialogClose>
          </div>
          <slot />
        </DialogContent>
      </DialogOverlay>
    </DialogPortal>
  </DialogRoot>
</template>
