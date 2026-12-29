<script setup lang="ts">
import { ConfigProvider, TooltipProvider } from 'reka-ui';
import { RouterView } from 'vue-router';

import { AppToaster } from '@/components/ui';
import { useLanguage } from '@/composables/useLanguage';

const { language, direction } = useLanguage();
</script>

<template>
  <ConfigProvider :dir="direction" :locale="language">
    <TooltipProvider :delay-duration="300">
      <RouterView />
      <AppToaster />
    </TooltipProvider>
  </ConfigProvider>
</template>
