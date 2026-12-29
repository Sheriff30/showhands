<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import type { Language } from '@/app/i18n';
import PageHeader from '@/components/shared/PageHeader.vue';
import { AppCard, AppField, AppSelect } from '@/components/ui';
import { useLanguage } from '@/composables/useLanguage';
import { useTheme } from '@/composables/useTheme';

const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'ar', label: 'العربية' },
];

const { t } = useI18n();
const { theme, setTheme } = useTheme();
const { language, setLanguage } = useLanguage();
</script>

<template>
  <div class="flex flex-col gap-6">
    <PageHeader :title="t('nav.settings')" :description="t('settings.text')" />
    <AppCard class="flex max-w-md flex-col gap-5">
      <AppField v-slot="{ id }" :label="t('settings.theme')">
        <AppSelect
          :id="id"
          :model-value="theme"
          :options="[
            { value: 'light', label: t('settings.light') },
            { value: 'dark', label: t('settings.dark') },
          ]"
          @update:model-value="setTheme"
        />
      </AppField>
      <AppField v-slot="{ id }" :label="t('settings.language')">
        <AppSelect :id="id" :model-value="language" :options="LANGUAGE_OPTIONS" @update:model-value="setLanguage" />
      </AppField>
    </AppCard>
  </div>
</template>
