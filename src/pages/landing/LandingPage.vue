<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { RouterLink } from 'vue-router';

import AppLogo from '@/components/shared/AppLogo.vue';
import LanguageToggle from '@/components/shared/LanguageToggle.vue';
import MadeBy from '@/components/shared/MadeBy.vue';
import ThemeToggle from '@/components/shared/ThemeToggle.vue';
import { AppButton } from '@/components/ui';
import { useTitle } from '@/composables/useTitle';

import AskTheRoom from './AskTheRoom.vue';
import CodeForm from './CodeForm.vue';
import CrowdOfHands from './CrowdOfHands.vue';

const { t } = useI18n();
useTitle(() => t('landing.title'));
</script>

<template>
  <main class="overflow-x-clip">
    <section class="relative flex min-h-[46rem] flex-col lg:min-h-[52rem]">
      <header class="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-5 py-4">
        <AppLogo />
        <div class="flex items-center gap-1">
          <LanguageToggle />
          <ThemeToggle />
          <AppButton as-child variant="ghost" class="max-sm:hidden">
            <RouterLink :to="{ name: 'login' }">{{ t('auth.login.title') }}</RouterLink>
          </AppButton>
        </div>
      </header>
      <div class="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-5 pt-8 lg:pt-12">
        <h1
          class="max-w-4xl text-6xl font-black tracking-tight text-balance text-fg sm:text-7xl lg:text-7xl rtl:leading-tight rtl:tracking-normal"
        >
          {{ t('landing.title') }}
        </h1>
        <p class="max-w-xl text-lg text-pretty text-fg">{{ t('landing.text') }}</p>
        <div class="flex flex-wrap items-center gap-3">
          <AppButton as-child size="lg" class="h-12 px-6 text-md">
            <RouterLink :to="{ name: 'demo' }">{{ t('landing.try') }}</RouterLink>
          </AppButton>
          <RouterLink
            :to="{ name: 'sign-up' }"
            class="rounded-sm px-2 text-md font-semibold text-fg underline underline-offset-4 focus-ring"
          >
            {{ t('auth.signUp.title') }}
          </RouterLink>
        </div>
      </div>
      <CrowdOfHands class="absolute inset-x-0 bottom-0" />
    </section>
    <div>
      <section class="bg-surface">
        <div class="mx-auto grid max-w-6xl items-center gap-x-16 gap-y-10 px-5 py-20 lg:grid-cols-[20rem_1fr]">
          <div class="flex flex-col gap-3">
            <h2 class="text-4xl font-black tracking-tight text-balance text-fg rtl:tracking-normal">
              {{ t('landing.ask.title') }}
            </h2>
            <p class="text-lg text-pretty text-fg-muted">{{ t('landing.ask.text') }}</p>
          </div>
          <AskTheRoom />
        </div>
      </section>
      <section class="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-3">
        <div v-for="kind in ['choice', 'scale', 'words']" :key="kind" class="border-t-4 border-fg pt-5">
          <h2 class="text-2xl font-extrabold text-fg">{{ t(`ask.kinds.${kind}`) }}</h2>
          <p class="mt-2 text-md text-pretty text-fg">{{ t(`landing.kinds.${kind}`) }}</p>
        </div>
      </section>
      <section class="mx-auto flex max-w-6xl flex-col gap-5 px-5 pb-24">
        <h2 class="text-3xl font-black text-balance text-fg">{{ t('landing.join') }}</h2>
        <CodeForm />
      </section>
    </div>
    <MadeBy />
  </main>
</template>
