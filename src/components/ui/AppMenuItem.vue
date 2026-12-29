<script setup lang="ts">
import { DropdownMenuItem } from 'reka-ui';

import { cn } from '@/lib/cn';

type Props = { tone?: 'normal' | 'danger' };

const { tone = 'normal' } = defineProps<Props>();
const emit = defineEmits<{ select: [] }>();
</script>

<template>
  <DropdownMenuItem
    :class="
      cn(
        'flex h-control-md w-full cursor-pointer items-center gap-2.5 rounded-md px-2 text-sm outline-none data-highlighted:bg-hover [&_svg]:size-4',
        tone === 'danger' ? 'text-danger' : 'text-fg [&_svg]:text-fg-muted',
      )
    "
    @select="emit('select')"
  >
    <slot />
  </DropdownMenuItem>
</template>
