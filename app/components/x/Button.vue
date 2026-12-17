<script lang="ts" setup>
import type { ButtonComponent } from "~~/shared/types/components/button";
defineProps<ButtonComponent>();
</script>

<template>
  <button :class="[variant]">
    {{ text }}
  </button>
</template>

<style scoped>
@reference "tailwindcss";

.primary {
  @apply w-full bg-emerald-500 hover:bg-emerald-400 py-2 font-semibold text-white transition-colors cursor-pointer rounded-md;
}
</style>
