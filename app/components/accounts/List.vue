<script lang="ts" setup>
import { useAppStore } from "~/stores";
import type { AccountResponse } from "~~/shared/types/api/account";

const store = useAppStore();
const accounts = ref<AccountResponse[]>();

onMounted(async () => {
  try {
    accounts.value = await $fetch("/api/accounts");
  } catch (error) {
    console.error(error);
  }
});
</script>

<template>
  <div class="flex gap-x-2">
    <div
      v-for="account in accounts"
      :key="account.id"
      class="border border-dashed border-neutral-400 pt-1 px-3 text-sm  rounded-lg"
    >
      {{ account.name }}
      <span class="block -mt-1 text-2xl font-bold font-[Geist_Mono] tracking-tighter">
      {{ account.originalBalance }} {{ account.currency}}
      </span>
    </div>

    <button
      class="flex flex-col items-center justify-center border border-dashed border-neutral-400 px-4 pt-0 pb-2 text-3xl text-neutral-400 select-none rounded-lg"
      @click="store.toggleModal('create-account')"
    >
      +
      <p class="-mt-2 text-sm text-neutral-700 font-normal font-[Geist_Mono]">
        Add New Account
      </p>
    </button>
  </div>
</template>
