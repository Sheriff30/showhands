<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue';
import {
  PaginationEllipsis,
  PaginationList,
  PaginationListItem,
  PaginationNext,
  PaginationPrev,
  PaginationRoot,
} from 'reka-ui';
import { useI18n } from 'vue-i18n';

type Props = { total: number; perPage: number };

const { total, perPage } = defineProps<Props>();
const page = defineModel<number>('page', { required: true });

const STEP =
  'focus-ring text-fg-muted hover:bg-hover hover:text-fg flex size-control-md cursor-pointer items-center justify-center rounded-md text-sm disabled:pointer-events-none disabled:opacity-40';

const { t, n } = useI18n();
</script>

<template>
  <PaginationRoot v-model:page="page" :total="total" :items-per-page="perPage" :sibling-count="1" show-edges>
    <PaginationList v-slot="{ items }" class="flex items-center gap-1">
      <PaginationPrev :aria-label="t('common.previousPage')" :class="STEP">
        <ChevronLeft aria-hidden="true" class="size-4 rtl:-scale-x-100" />
      </PaginationPrev>
      <template v-for="(item, index) in items" :key="index">
        <PaginationListItem
          v-if="item.type === 'page'"
          :value="item.value"
          :aria-label="t('common.page', { page: item.value })"
          :class="[STEP, item.value === page && 'ink-block font-medium text-fg']"
        >
          {{ n(item.value) }}
        </PaginationListItem>
        <PaginationEllipsis v-else class="px-1 text-fg-muted">…</PaginationEllipsis>
      </template>
      <PaginationNext :aria-label="t('common.nextPage')" :class="STEP">
        <ChevronRight aria-hidden="true" class="size-4 rtl:-scale-x-100" />
      </PaginationNext>
    </PaginationList>
  </PaginationRoot>
</template>
