# Working in this repository

Vue 3 + TypeScript + Supabase. `pnpm check` must pass before anything is finished.

## Where code goes

- `src/api/*`: the only files that import the Supabase client. They take and return the app's own types, never raw rows, and throw errors.
- `src/pages/<name>/`: a page, its parts, and its `queries.ts` (TanStack Query). Something moves to `components/` once two pages need it.
- `src/components/ui`: no words, no routes, no data. Import from `@/components/ui`, never from a file inside it.
- `src/composables`: one `useX` per file, returning refs and functions.

## State

| What                            | Where                           |
| ------------------------------- | ------------------------------- |
| Anything the server knows       | TanStack Query, in `queries.ts` |
| A list's page, search and order | The address, `useListState`     |
| Who is signed in                | `stores/session.ts`             |
| Everything else                 | A `ref` in the component        |

Never copy server data into a store or a `ref`.

## Vue

- `<script setup lang="ts">`, then `<template>`. No Options API, no `<style>` blocks.
- `defineProps<Props>()` with a `Props` type, destructured. `defineModel` for two-way values, typed `defineEmits` for events.
- `computed` for what follows from other values. `watch` only for effects outside Vue.
- Handlers are `handleX`, booleans are `isX` or `hasX`.
- `type`, not `interface`. No `any`, no `!`.

## Look and words

- Semantic colours only (`bg-surface`, `text-fg-muted`), never a palette step or a hex, so both themes work.
- `start` and `end`, `ps-` and `me-`, never left and right. Arrows get `rtl:-scale-x-100`.
- Every word goes through `t()` and exists in `en.json` and `ar.json`. Counted words use plurals.
- What a person typed goes in `<bdi>`; emails and passwords are `dir="ltr"`.
- An icon button has an `aria-label`; an icon beside a word is `aria-hidden`.

## Forms

`useZodForm` with a `schema` function (so its messages follow the language), and `AppField` around each control with `v-bind="control"`. Say what went wrong and what to do about it. Never lose what was typed.

## Supabase

- The project is shared by several apps: everything of this one is in the `showhands` schema.
- Guests are real, anonymous users. `fill_demo()` gives each one sample data of their own.
- Every table has Row Level Security and policies in the same migration. The router's guard is for showing the right page, not for protection.
- Everything named `VITE_…` is public. The secret (`service_role`) key never comes near this repository.
- Searching, sorting and paging happen in Postgres, and every order ends with the id.

## Tests

Test what a person sees and does, through `renderApp('/address')` with `@/api/*` mocked. Not the names of functions, and no snapshots.
