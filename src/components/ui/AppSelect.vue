<script setup lang="ts" generic="T extends string">
import { Check, ChevronDown } from '@lucide/vue';
import {
  SelectContent,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from 'reka-ui';

import { cn } from '@/lib/cn';

import { FIELD } from './field';

type Props = { options: readonly { value: T; label: string }[]; placeholder?: string; class?: string };

const { options, placeholder, class: className } = defineProps<Props>();
const value = defineModel<T>({ required: true });
</script>

<template>
  <SelectRoot v-model="value">
    <SelectTrigger
      v-bind="$attrs"
      :class="cn(FIELD, 'flex cursor-pointer items-center justify-between gap-2 text-start', className)"
    >
      <SelectValue :placeholder="placeholder" class="truncate" />
      <SelectIcon as-child>
        <ChevronDown aria-hidden="true" class="size-4 shrink-0 text-fg-muted" />
      </SelectIcon>
    </SelectTrigger>
    <SelectPortal>
      <SelectContent
        position="popper"
        :side-offset="4"
        :collision-padding="8"
        class="z-50 max-h-(--reka-select-content-available-height) min-w-(--reka-select-trigger-width) overflow-hidden rounded-lg bg-surface-raised shadow-raised duration-fast data-[state=open]:animate-in data-[state=open]:fade-in-0"
      >
        <SelectViewport class="p-1">
          <SelectItem
            v-for="option in options"
            :key="option.value"
            :value="option.value"
            class="flex h-control-md cursor-pointer items-center justify-between gap-4 rounded-md px-2 text-sm text-fg outline-none data-highlighted:bg-hover"
          >
            <SelectItemText>{{ option.label }}</SelectItemText>
            <SelectItemIndicator>
              <Check aria-hidden="true" class="size-4 text-accent" />
            </SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
