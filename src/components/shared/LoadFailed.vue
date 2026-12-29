<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import { AppAlert } from '@/components/ui';

const emit = defineEmits<{ retry: [] }>();
const { t } = useI18n();
</script>

<template>
  <AppAlert tone="danger">
    {{ t('common.loadFailed') }}
    <button type="button" class="cursor-pointer rounded-sm font-medium underline focus-ring" @click="emit('retry')">
      {{ t('common.retry') }}
    </button>
  </AppAlert>
</template>
