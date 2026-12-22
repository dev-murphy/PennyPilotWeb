<script lang="ts" setup>
import { useAppStore } from "~/stores";
definePageMeta({
  middleware: ["auth"],
});

const store = useAppStore();
const { clear } = useUserSession();

async function logout() {
  try {
    await $fetch("/api/auth/logout", {
      method: "POST",
    });
    clear();
  } catch (error) {
    console.error(error);
  }
}
</script>

<template>
  <div class="h-screen bg-neutral-100 p-5">
    <div class="flex justify-between">
      <h1 class="w-full grow">Dashboard - Penny Pilot</h1>
      <XButton
        id="logout-btn"
        text="Logout"
        variant="primary"
        class="max-w-25"
        @click="logout"
      />
    </div>
    <AccountsList />

    <AccountsModal v-if="store.modalOpen === 'create-account'" />
  </div>
</template>
