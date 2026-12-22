<script lang="ts" setup>
import { useAppStore } from "~/stores";

const props = withDefaults(
  defineProps<{
    initialState?: boolean;
    modelValue: string;
  }>(),
  { initialState: false },
);

defineEmits<{ (e: "update:modelValue", value: string): void }>();

const store = useAppStore();
const isMenuOpen = ref(props.initialState);
function toggleOpen() {
  isMenuOpen.value = !isMenuOpen.value;
}
</script>

<template>
  <div class="relative" @click.prevent="toggleOpen">
    <!-- button -->
    <slot :is-menu-open="isMenuOpen" />

    <Transition>
      <div
        v-if="isMenuOpen"
        class="w-max absolute top-full right-0 translate-y-1 h-50 bg-white flex flex-col border border-neutral-200 p-1.5 overflow-y-auto rounded-md"
      >
        <button
          v-for="currency in store.currencies"
          :key="currency.id"
          :class="[
            'flex items-center py-1 font-[Geist_Mono] cursor-pointer',
            {
              'hover:bg-neutral-200/50': modelValue !== currency.code,
              'bg-emerald-500 text-white': modelValue === currency.code,
            },
          ]"
          @click="$emit('update:modelValue', currency.code)"
        >
          <span
            :class="[
              'w-15 font-[Inter] text-center inline-block',
              {
                'text-emerald-500': modelValue !== currency.code,
                'text-white': modelValue === currency.code,
              },
            ]"
          >
            {{ currency.symbol }}
          </span>
          <span class="w-[24ch] inline-block text-left truncate">
            {{ currency.name }}
          </span>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
