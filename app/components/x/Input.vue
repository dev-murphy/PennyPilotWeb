<script lang="ts" setup>
import type { InputComponent } from "~~/shared/types/components/input";

const props = defineProps<InputComponent>();
defineEmits<{ (e: "update:modelValue", value: string): void }>();

const showPassword = ref(
  props.type === "password" ? props.initialShowPassword : false,
);

function toogleShowPassword() {
  if (props.type === "password") {
    showPassword.value = !showPassword.value;
  }
}

const styles = {
  primary:
    "w-full text-base border border-neutral-200 outline-none hover:border-neutral-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-400/10 transition-colors rounded-md",
};
</script>

<template>
  <div class="space-y-1">
    <label v-if="label" :for="id" class="block text-sm font-bold">{{
      label
    }}</label>
    <div class="relative">
      <input
        v-if="type === 'number'"
        :id="id"
        :value="modelValue"
        :placeholder="placeholder"
        :min="min"
        :max="max"
        :step="step"
        :class="[styles[variant], 'px-2 py-1']"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
      <input
        v-else
        :type="type === 'password' && showPassword ? 'text' : type"
        :value="modelValue"
        :placeholder="placeholder"
        :maxlength="maxLength"
        :minlength="minLength"
        :autocomplete="autocomplete"
        :class="[
          styles[variant],
          {
            'px-2 py-1': type === 'email' || type === 'text',
            'pl-2 pr-9 py-1': type === 'password',
          },
        ]"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
      <button
        v-if="type === 'password'"
        class="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer"
        @click="toogleShowPassword"
      >
        <IconsEye v-show="!showPassword" class="w-6 h-6" />
        <IconsEyeOff v-show="showPassword" class="w-6 h-6" />
      </button>
    </div>

    <div class="text-red-400 text-sm">
      <p v-if="error">* {{ error }}</p>
    </div>
  </div>
</template>
