import { computed, nextTick, reactive, ref, type Ref, watch } from 'vue';
import type { z } from 'zod';

type Values = Record<string, unknown>;
type Errors<T> = Partial<Record<keyof T & string, string>>;

type Options<TSchema extends z.ZodType<Values, Values>> = {
  /** A function, so its messages follow the language. */
  schema: () => TSchema;
  initial: z.input<TSchema>;
  onSubmit: (values: z.output<TSchema>) => Promise<void> | void;
};

/**
 * A form checked by a Zod schema. Problems wait for the first submit, then follow the typing; the first field with one
 * gets the focus. Give each control the field's name as its `name`.
 */
export function useZodForm<TSchema extends z.ZodType<Values, Values>>({ schema, initial, onSubmit }: Options<TSchema>) {
  type Input = z.input<TSchema>;
  const values = reactive({ ...initial }) as Input;
  const errors = ref({}) as Ref<Errors<Input>>;
  const isSubmitting = ref(false);
  const wasTried = ref(false);

  const check = () => {
    const result = schema().safeParse(values);
    const found: Record<string, string> = {};
    for (const issue of result.error?.issues ?? []) found[String(issue.path[0])] ??= issue.message;
    errors.value = found as Errors<Input>;
    return result;
  };

  watch([() => ({ ...values }), schema], () => {
    if (wasTried.value) check();
  });

  const focusFirst = async (form: EventTarget | null) => {
    await nextTick();
    if (form instanceof HTMLElement) form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  };

  const submit = async (event: Event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (isSubmitting.value) return;
    wasTried.value = true;
    const result = check();
    if (!result.success) return focusFirst(form);
    isSubmitting.value = true;
    try {
      await onSubmit(result.data);
    } finally {
      isSubmitting.value = false;
    }
    // Something only the server knows, set with `setError`.
    if (Object.keys(errors.value).length) await focusFirst(form);
  };

  const setError = (field: keyof Input & string, message: string) => {
    errors.value = { ...errors.value, [field]: message };
  };

  const reset = () => {
    Object.assign(values, initial);
    wasTried.value = false;
    errors.value = {};
  };

  return {
    values,
    errors: computed(() => errors.value),
    isSubmitting: computed(() => isSubmitting.value),
    submit,
    setError,
    reset,
  };
}
