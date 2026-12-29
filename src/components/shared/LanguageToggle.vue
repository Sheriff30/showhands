<script setup lang="ts">
import { computed } from 'vue';

import { AppButton } from '@/components/ui';
import { useLanguage } from '@/composables/useLanguage';

const { language, setLanguage } = useLanguage();
const other = computed(() => (language.value === 'ar' ? 'en' : 'ar'));
</script>

<template>
  <!-- Named in its own language, for whoever can't read this one. -->
  <AppButton variant="ghost" :lang="other" @click="setLanguage(other)">
    {{ other === 'ar' ? 'العربية' : 'English' }}
  </AppButton>
</template>
