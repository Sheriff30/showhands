<script setup lang="ts" generic="TRow extends { id: string }, TKey extends string">
import { ArrowDown, ArrowUp, ChevronsUpDown } from '@lucide/vue';

import AppSkeleton from './AppSkeleton.vue';

export type Order<TKey> = { key: TKey; isDescending: boolean };
export type Column<TKey> = { key: TKey; label: string; isSortable?: boolean };

type Props = {
  /** What the table is of, for whoever can't see it. */
  caption: string;
  columns: readonly Column<TKey>[];
  rows: readonly TRow[];
  isLoading?: boolean;
  /** The next page is on its way: this one stays, faded. */
  isStale?: boolean;
};

const { caption, columns, rows, isLoading, isStale } = defineProps<Props>();
const order = defineModel<Order<TKey>>('order');
defineSlots<{
  cell(props: { row: TRow; column: TKey }): unknown;
  actions?(props: { row: TRow }): unknown;
  empty(): unknown;
}>();

const orderOf = (key: TKey) => {
  if (order.value?.key !== key) return 'none';
  return order.value.isDescending ? 'descending' : 'ascending';
};
const handleSort = (key: TKey) => {
  order.value = { key, isDescending: orderOf(key) === 'ascending' };
};
const ICONS = { none: ChevronsUpDown, ascending: ArrowUp, descending: ArrowDown } as const;
</script>

<template>
  <div class="relative overflow-x-auto rounded-lg border border-border bg-surface">
    <table class="w-full text-sm" :aria-busy="isLoading || isStale">
      <caption class="sr-only">
        {{
          caption
        }}
      </caption>
      <thead class="border-b border-border bg-surface-sunken">
        <tr>
          <th
            v-for="{ key, label, isSortable } in columns"
            :key="key"
            scope="col"
            :aria-sort="isSortable ? orderOf(key) : undefined"
            class="h-9 px-4 text-start text-xs font-medium whitespace-nowrap text-fg-muted"
          >
            <button
              v-if="isSortable"
              type="button"
              class="-mx-1 flex cursor-pointer items-center gap-1.5 rounded-sm px-1 focus-ring hover:text-fg"
              @click="handleSort(key)"
            >
              {{ label }}
              <component :is="ICONS[orderOf(key)]" aria-hidden="true" class="size-3.5" />
            </button>
            <template v-else>{{ label }}</template>
          </th>
          <th v-if="$slots.actions" scope="col" class="w-0 px-2"><span class="sr-only">—</span></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border-subtle transition-opacity" :class="isStale && 'opacity-50'">
        <template v-if="isLoading">
          <tr v-for="line in 5" :key="line">
            <td v-for="{ key } in columns" :key="key" class="h-11 px-4"><AppSkeleton class="w-3/4" /></td>
            <td v-if="$slots.actions" />
          </tr>
        </template>
        <template v-else>
          <tr v-for="row in rows" :key="row.id" class="transition-colors hover:bg-hover">
            <td v-for="{ key } in columns" :key="key" class="h-11 px-4 text-fg">
              <slot name="cell" :row="row" :column="key" />
            </td>
            <td v-if="$slots.actions" class="px-2 text-end"><slot name="actions" :row="row" /></td>
          </tr>
          <tr v-if="rows.length === 0">
            <td :colspan="columns.length + ($slots.actions ? 1 : 0)"><slot name="empty" /></td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>
