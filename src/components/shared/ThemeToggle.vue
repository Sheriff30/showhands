<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue';
import { useI18n } from 'vue-i18n';

import { AppButton, AppTooltip } from '@/components/ui';
import { useTheme } from '@/composables/useTheme';

const { t } = useI18n();
const { theme, setTheme } = useTheme();
</script>

<template>
  <AppTooltip :label="t(theme === 'dark' ? 'app.toLight' : 'app.toDark')">
    <AppButton
      variant="ghost"
      size="icon"
      :aria-label="t(theme === 'dark' ? 'app.toLight' : 'app.toDark')"
      @click="setTheme(theme === 'dark' ? 'light' : 'dark')"
    >
      <Sun v-if="theme === 'dark'" aria-hidden="true" />
      <Moon v-else aria-hidden="true" />
    </AppButton>
  </AppTooltip>
</template>
