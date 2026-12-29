<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

import { AppButton } from '@/components/ui';

const { t } = useI18n();
const router = useRouter();
const code = ref('');
const handleJoin = () => router.push({ name: 'vote', params: { code: code.value.trim().toUpperCase() } });
</script>

<template>
  <form class="flex max-w-sm gap-2" @submit.prevent="handleJoin">
    <input
      v-model="code"
      required
      pattern="\s*[A-Za-z2-9]{5}\s*"
      :title="t('code.shape')"
      maxlength="7"
      dir="ltr"
      autocomplete="off"
      autocapitalize="characters"
      :aria-label="t('code.label')"
      :placeholder="t('code.label')"
      class="h-12 min-w-0 grow rounded-md border-2 border-fg bg-surface px-4 font-mono text-lg font-semibold text-fg uppercase focus-ring placeholder:font-sans placeholder:text-md placeholder:font-normal placeholder:text-fg-muted placeholder:normal-case"
    />
    <AppButton type="submit" size="lg" class="h-12 px-6 text-md">{{ t('code.join') }}</AppButton>
  </form>
</template>
