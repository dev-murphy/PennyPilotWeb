<script lang="ts" setup>
import { evaluate } from "mathjs";

withDefaults(
  defineProps<{ id: string; required?: boolean; error?: string }>(),
  {
    error: "",
    required: false,
  },
);
const emits = defineEmits<{ (e: "set-value", val: number): void }>();

const inputRef = useTemplateRef<HTMLInputElement>("figureInput");
const equation = ref("");
const inputValue = ref("");
const operators = ["+", "/", "-", "*"];

const result = computed(() => {
  const currentValue = normalizeNumber(inputValue.value);

  // if there is no operators,
  // then return current input value
  if (equation.value === "") return inputValue.value;

  // otherwise, create full equation
  const fullEquation = equation.value + currentValue;

  // check for dividing by zero operations
  if (/\/\s*0(?:\s|$)/.test(fullEquation)) {
    return "Invalid Operation";
  }

  // evaluate full equation
  return evaluate(fullEquation);
});

watch(result, (value) => {
  emits("set-value", Number(value));
});

const hasOperator = computed(() => {
  return operators.some((operator) => equation.value.includes(operator));
});

function handleInput(event: InputEvent) {
  let val = (event.target as HTMLInputElement).value.trim();

  // check the last character
  const lastChar = val.at(-1);
  const hasDuplicateOperator = /[+\-*/]$/.test(val.slice(0, -1));

  // start creating equation
  if (lastChar && operators.includes(lastChar)) {
    const currentNumber = normalizeNumber(val.slice(0, -1));

    // ignore duplicate operators
    if (hasDuplicateOperator) {
      inputValue.value = val.slice(0, -1);
      return;
    }

    equation.value += `${currentNumber} ${lastChar} `;
    inputValue.value = "";
    return;
  }

  val = val.replace(/[^\d.]/g, "");
  const parts = val.split(".");
  if (parts.length >= 2) {
    val = `${parts[0]}.${parts[1]?.slice(0, 2)}`;
  }

  val = val.replace(/^0+(?=\d)/, "");
  inputValue.value = val;
}

function handleKeydown(event: KeyboardEvent) {
  if (event.code === "Backspace" && inputValue.value === "") {
    event.preventDefault();
    if (equation.value !== "") {
      let parts = equation.value.trim().split(" ");
      let prevInput = parts.at(-2);
      inputValue.value = prevInput === undefined ? "" : prevInput;
      equation.value = parts.slice(0, -2).join(" ") + " ";
    }
  }
}

function focusInput() {
  if (inputRef.value) {
    inputRef.value.focus();
  }
}
</script>

<template>
  <div>
    <div
      :class="[
        'relative border font-[Geist_Mono] focus-within:ring-5 rounded-lg',
        error === ''
          ? 'border-neutral-200 focus-within:border-emerald-400 focus-within:ring-emerald-500/10'
          : 'bg-red-100/40 border-red-300 focus-within:ring-5 focus-within:ring-red-400/10',
      ]"
      @click="focusInput"
    >
      <div
        v-if="hasOperator"
        class="py-1 px-3 border-b border-neutral-200 text-sm text-neutral-500"
      >
        {{ equation }}
        <span class="text-black">{{ formatCurrency(inputValue) }}</span>
      </div>
      <div class="w-full px-3 py-1 text-3xl font-[Geist_Mono] font-bold">
        {{ formatCurrency(result) }}
      </div>
      <input
        :id="id"
        ref="figureInput"
        type="text"
        :required="required"
        class="w-full absolute top-0 opacity-0 -z-2"
        @input="handleInput"
        @keydown="handleKeydown"
        v-model="inputValue"
      />
    </div>
    <span v-if="error !== ''" class="text-sm text-red-500">* {{ error }}</span>
  </div>
</template>
