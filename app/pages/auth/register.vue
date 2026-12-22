<script lang="ts" setup>
import { useAppStore } from "~/stores";

definePageMeta({
  middleware: ['auth']
});

const { fetch: refreshToken } = useUserSession();
const store = useAppStore();

const initialRegisterForm: RegisterFormData = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const registerForm = ref<RegisterFormData>({ ...initialRegisterForm });
const registerFormErrors = ref<RegisterFormErrors>({});
const statusMessage = ref<string | null>();

function validateFormData() {
  const result = registerFormSchema.safeParse(registerForm.value);

  if (!result.success) {
    registerFormErrors.value = result.error.issues.reduce(
      (acc: RegisterFormErrors, issue) => {
        const key = issue.path[0] as keyof RegisterFormData;
        acc[key] = issue.message;
        return acc;
      },
      {} as RegisterFormErrors,
    );
    return false;
  }

  registerFormErrors.value = {};
  return true;
}

async function onSubmit() {
  statusMessage.value = null;

  if (!validateFormData()) return;

  try {
    const response = await $fetch("/api/auth/register", {
      method: "POST",
      body: registerForm.value,
    });

    statusMessage.value = "Logged in successfully";

    if (response.statusCode === 200) {
      registerForm.value = initialRegisterForm;
      refreshToken();

      // set as new user
      store.user.isNewUser = true;
    }
  } catch (error: any) {
    statusMessage.value = "";
  }
}
</script>

<template>
  <div class="h-screen bg-neutral-200 flex items-center justify-center">
    <div class="w-full max-w-120 bg-neutral-100 p-8 rounded-2xl shadow-xl">
      <div class="flex items-center divide-x divide-neutral-300 pb-5">
        <NuxtImg src="/logotype-black.webp" class="h-14 pr-5" />
        <div class="pl-5">
          <h1 class="text-3xl font-black">Register</h1>
          <p class="text-neutral-500">Welcome to Penny Pilot</p>
        </div>
      </div>

      <XInput
        id="register-firstname"
        label="First Name"
        type="text"
        variant="primary"
        :required="true"
        :error="registerFormErrors.firstName"
        v-model="registerForm.firstName"
      />

      <XInput
        id="register-lastname"
        label="Last Name"
        type="text"
        variant="primary"
        :required="true"
        :error="registerFormErrors.lastName"
        v-model="registerForm.lastName"
      />

      <XInput
        id="register-email"
        label="Email"
        type="email"
        variant="primary"
        :required="true"
        :error="registerFormErrors.email"
        v-model="registerForm.email"
      />

      <XInput
        id="register-password"
        label="Password"
        type="password"
        variant="primary"
        :required="true"
        :error="registerFormErrors.password"
        v-model="registerForm.password"
      />

      <XInput
        id="register-confirmpassword"
        label="Confirm Password"
        type="password"
        variant="primary"
        :required="true"
        :error="registerFormErrors.confirmPassword"
        v-model="registerForm.confirmPassword"
      />

      <XButton id="register-btn" text="Register" variant="primary" @click="onSubmit" />
    </div>
  </div>
</template>
