<script setup lang="ts">
import { BarChart3, Gauge, type LucideIcon, MessageCircle, Plus, X } from '@lucide/vue';
import { computed, nextTick, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

import { type Kind, KINDS, pollsApi } from '@/api/polls';
import { AppAlert, AppButton, AppCheckbox, AppDialog, AppField, AppInput } from '@/components/ui';
import { usePollChange } from '@/composables/usePolls';

const isOpen = defineModel<boolean>('open', { default: false });

const MOST_OPTIONS = 6;
const ICONS: Record<Kind, LucideIcon> = { choice: BarChart3, scale: Gauge, words: MessageCircle };

const { t } = useI18n();
const router = useRouter();
const kind = ref<Kind>('choice');
const question = ref('');
const options = ref(['', '']);
const isMany = ref(false);
const wasTried = ref(false);
const { mutate: create, isPending, isError, reset } = usePollChange(pollsApi.create);

const filled = computed(() => options.value.map((option) => option.trim()).filter(Boolean));
const problems = computed(() => ({
  question: question.value.trim() ? undefined : t('ask.noQuestion'),
  options: kind.value !== 'choice' || filled.value.length > 1 ? undefined : t('ask.noOptions'),
}));
const handleAdd = async () => {
  options.value.push('');
  await nextTick();
  document.getElementById(`option-${options.value.length - 1}`)?.focus();
};
const handleCreate = () => {
  wasTried.value = true;
  if (problems.value.question || problems.value.options) return;
  create(
    { kind: kind.value, question: question.value.trim(), options: filled.value, isMany: isMany.value },
    { onSuccess: (id) => void router.push({ name: 'poll', params: { id } }) },
  );
};
watch(isOpen, (opened) => {
  if (!opened) return;
  kind.value = 'choice';
  question.value = '';
  options.value = ['', ''];
  isMany.value = wasTried.value = false;
  reset();
});
</script>

<template>
  <AppDialog v-model:open="isOpen" :title="t('polls.add')">
    <form novalidate class="flex flex-col gap-5" @submit.prevent="handleCreate">
      <AppAlert v-if="isError" tone="danger">{{ t('common.failed') }}</AppAlert>
      <fieldset>
        <legend class="sr-only">{{ t('ask.kind') }}</legend>
        <div class="grid grid-cols-3 gap-2">
          <label
            v-for="each in KINDS"
            :key="each"
            class="flex h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border border-border-strong text-sm font-semibold text-fg has-checked:bg-accent has-checked:text-accent-fg has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
          >
            <input v-model="kind" type="radio" name="kind" :value="each" class="sr-only" />
            <component :is="ICONS[each]" aria-hidden="true" class="size-5" />
            {{ t(`ask.kinds.${each}`) }}
          </label>
        </div>
        <p class="mt-2 text-sm text-fg-muted">{{ t(`ask.about.${kind}`) }}</p>
      </fieldset>
      <AppField
        v-slot="control"
        is-required
        :label="t('ask.question')"
        :error="wasTried ? problems.question : undefined"
      >
        <AppInput v-model="question" v-bind="control" maxlength="140" dir="auto" autocomplete="off" />
      </AppField>
      <fieldset v-if="kind === 'choice'" class="flex flex-col gap-2">
        <legend class="mb-1.5 text-sm font-medium text-fg">{{ t('ask.options') }}</legend>
        <div v-for="(_, index) in options" :key="index" class="flex gap-2">
          <AppInput
            :id="`option-${index}`"
            v-model="options[index]"
            maxlength="60"
            dir="auto"
            autocomplete="off"
            :aria-label="t('ask.option', { n: index + 1 })"
            :aria-invalid="(wasTried && !!problems.options && !options[index]?.trim()) || undefined"
          />
          <AppButton
            v-if="options.length > 2"
            variant="ghost"
            size="icon"
            :aria-label="t('ask.remove', { n: index + 1 })"
            @click="options.splice(index, 1)"
          >
            <X aria-hidden="true" />
          </AppButton>
        </div>
        <p v-if="wasTried && problems.options" role="alert" class="text-xs text-danger">{{ problems.options }}</p>
        <AppButton v-if="options.length < MOST_OPTIONS" variant="ghost" class="self-start" @click="handleAdd">
          <Plus aria-hidden="true" />
          {{ t('ask.more') }}
        </AppButton>
        <label class="mt-1 flex cursor-pointer items-center gap-2.5 text-sm text-fg">
          <AppCheckbox v-model="isMany" />
          {{ t('ask.many') }}
        </label>
      </fieldset>
      <AppButton type="submit" size="lg" :is-loading="isPending">{{ t('ask.submit') }}</AppButton>
    </form>
  </AppDialog>
</template>
