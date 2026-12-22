<script lang="ts" setup>
import { FetchError } from "ofetch";
import { useAppStore } from "~/stores";

const store = useAppStore();

const initialCreateAccountForm = {
  name: "",
  initialBalance: 0,
  currency: "JMD",
};

const createAccountForm = ref<CreateAccountFormData>({
  ...initialCreateAccountForm,
});
const createAccountErrors = ref<CreateAccountFormErrors>({});
const statusMessage = ref<string | null>();

function setInitialBalance(balance: number) {
  createAccountForm.value.initialBalance = balance;
}

function validateFormData() {
  const result = createAccountFormSchema.safeParse(createAccountForm.value);

  if (!result.success) {
    createAccountErrors.value = result.error.issues.reduce(
      (acc: CreateAccountFormErrors, issue) => {
        const key = issue.path[0] as keyof CreateAccountFormData;
        acc[key] = issue.message;
        return acc;
      },
      {} as CreateAccountFormErrors,
    );
    return false;
  }

  createAccountErrors.value = {};
  return true;
}

async function onSubmit() {
  if (!validateFormData()) return;

  try {
    await $fetch.raw("/api/accounts/create", {
      method: "POST",
      body: createAccountForm.value,
    });
  } catch (error) {
    const fetchError = error as FetchError;

    if (fetchError.response?.status === 401) {
      statusMessage.value =
        "You need to be authenticated to create an account.";
    }
  }
}
</script>

<template>
  <div
    class="absolute top-0 left-0 w-screen h-screen bg-black/10 backdrop-blur-sm z-10"
    @click="store.toggleModal('create-account')"
  >
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-150 bg-white flex flex-col p-6 gap-y-5 rounded-lg"
      @click.stop
    >
      <h1
        class="text-center text-3xl font-bold font-[Geist_Mono] tracking-tighter"
      >
        Create a new account
      </h1>

      <p
        v-if="statusMessage"
        class="bg-red-50 text-red-400 px-5 py-2 font-medium rounded-lg"
      >
        {{ statusMessage }}
      </p>

      <div class="flex flex-col gap-y-1">
        <label for="accountName" class="font-[Inter] tracking-tight"
          >Account Name</label
        >
        <input
          type="text"
          v-model="createAccountForm.name"
          name="accountName"
          placeholder="Enter Account Name"
          :class="[
            'p-2 border  focus:ring-5  text-xl font-[Geist_Mono] outline-none rounded-md',
            createAccountErrors.name
              ? 'border-red-500 focus:ring-red-500/10'
              : 'border-neutral-200 focus:border-emerald-400 focus:ring-emerald-400/10',
          ]"
        />
        <span v-if="createAccountErrors.name" class="text-sm text-red-500"
          >* {{ createAccountErrors.name }}</span
        >
      </div>

      <div class="flex flex-col gap-y-1">
        <label>Initial Balance</label>
        <div class="flex gap-x-3">
          <FigureInput
            id="account-initial-balance"
            class="flex-1"
            :error="createAccountErrors.initialBalance"
            @set-value="setInitialBalance"
          />
          <CurrencyDropdown
            v-slot="{ isMenuOpen }"
            v-model="createAccountForm.currency"
          >
            <button
              class="h-11 flex items-center gap-x-1 border border-neutral-300 px-3 text-xl font-[Geist_Mono] rounded-lg"
            >
              {{ createAccountForm.currency }}
              <IconsChevronDown
                :class="[
                  'w-6 h-6 mt-0.5 text-neutral-400',
                  {
                    'rotate-180': isMenuOpen,
                  },
                ]"
              />
            </button>
          </CurrencyDropdown>
        </div>
      </div>

      <XButton
        id="create-account-btn"
        text="Create Account"
        variant="primary"
        @click="onSubmit"
      />
    </div>
  </div>
</template>
