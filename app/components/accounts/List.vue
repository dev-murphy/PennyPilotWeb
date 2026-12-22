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
      class="border border-neutral-400 pt-1.5 px-3 text-sm text-center font-black rounded-lg"
    >
      {{ account.name }} - {{ account.accountType }}
      <span class="block -mt-1 text-xl font-thin font-[Geist_Mono] tracking-tighter">
      ${{ formatCurrency(account.balance) }} {{ account.currencyCode }}
      </span>
    </div>

    <button
      class="flex flex-col items-center justify-center bg-neutral-200/50 hover:bg-emerald-200/20 border border-dashed border-neutral-400 hover:border-emerald-500 px-4 pt-0 pb-2 text-3xl text-neutral-400 hover:text-emerald-500 transition-all select-none cursor-pointer rounded-lg"
      @click="store.toggleModal('create-account')"
    >
      +
      <p class="-mt-2 text-sm text-neutral-700 font-normal font-[Geist_Mono]">
        Add Account
      </p>
    </button>
  </div>
</template>
