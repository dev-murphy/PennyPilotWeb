<script lang="ts" setup>
import { useAppStore } from "~/stores";
import type { Currency } from "~~/shared/types/api/currency";

const store = useAppStore();

const { data } = await useAsyncData("currencies", () =>
  $fetch<Currency[]>("/api/currencies"),
);

watch(
  data,
  (value) => {
    store.currencies = value ? value : [];
  },
  { immediate: true },
);
</script>

<template>
  <div class="font-[Inter]">
    <NuxtPage />
  </div>
</template>
