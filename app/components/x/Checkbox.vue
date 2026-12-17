<script lang="ts" setup>
import type { RadioComponent } from "~~/shared/types/components/input";

defineProps<RadioComponent>();
defineEmits<{ (e: "update:modelValue", val: boolean): void }>();
</script>

<template>
  <label :for="id" class="group w-max flex items-center gap-x-2 cursor-pointer">
    <div
      :class="[
        'w-4 h-4 flex items-center justify-center border transition-colors rounded-sm',
        {
          'border-emerald-500 bg-emerald-500': modelValue,
          'border-neutral-300 group-hover:border-neutral-400 bg-transparent':
            !modelValue,
        },
      ]"
    >
      <IconsCheck v-if="modelValue" class="w-3.5 h-3.5 text-white" />
    </div>
    <span class="select-none text-neutral-400">{{ text }}</span>

    <!-- actual input -->
    <input
      :id="id"
      type="checkbox"
      :value="modelValue"
      class="hidden"
      @change="$emit('update:modelValue', !modelValue)"
    />
  </label>
</template>
