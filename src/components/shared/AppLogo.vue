<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>

<template>
  <span class="flex items-center gap-2 font-semibold text-fg">
    <img src="/favicon.svg" alt="" width="24" height="24" />
    {{ t('app.name') }}
  </span>
</template>
