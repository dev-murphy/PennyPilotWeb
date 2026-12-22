<script lang="ts" setup>
import { useAppStore } from '~/stores';

definePageMeta({
  middleware: ['auth']
});

const { fetch: refreshToken, clear } = useUserSession();
const router = useRouter();
const store = useAppStore();

const initialLoginForm: LoginFormData = {
  email: "",
  password: ""
};

const loginForm = ref<LoginFormData>({ ...initialLoginForm });
const loginErrors = ref<LoginFormErrors>({});
const statusMessage = ref<string|null>();
const rememberMe = ref(false);

function validateFormData() {
  const result = loginFormSchema.safeParse(loginForm.value);

  if (!result.success) {
    loginErrors.value = result.error.issues.reduce((acc: LoginFormErrors, issue) => {
      const key = issue.path[0] as keyof LoginFormData;
      acc[key] = issue.message;
      return acc;
    }, {} as LoginFormErrors);
    return false;
  }

  loginErrors.value = {};
  return true;
}

async function onSubmit() {
  statusMessage.value = null;

  if (!validateFormData()) return;

  try {
    const response = await $fetch("/api/auth/login", {
      method: "POST",
      body: loginForm.value,
    });
    
    statusMessage.value = "Logged in successfully";

    if (response.statusCode === 200) {
      loginForm.value = initialLoginForm;
      refreshToken();

      // set to existing user
      store.user.isNewUser = false;

      setTimeout(() => {
        router.replace({ path: "/dashboard" });
      }, 1000);
    }
  } catch (error: any) {
    statusMessage.value = "There was an unexpected error. Please try again later";
  }
}

async function logout() {
  try {
    const response = await $fetch("/api/auth/logout", {
      method: "POST",
    });
    await clear();

    alert(response.message);
  } catch {
    alert("Failed to log out");
  }
}
</script>

<template>
  <div class="h-screen bg-neutral-200 flex items-center justify-center">
    <div class="w-full max-w-120 bg-neutral-100 p-8 rounded-2xl shadow-xl">
      <div class="flex items-center divide-x divide-neutral-300 pb-5">
        <NuxtImg src="/logotype-black.webp" class="h-14 pr-5" />
        <div class="pl-5">
          <h1 class="text-3xl font-black">Login</h1>
          <p class="text-neutral-500">Welcome back to Penny Pilot</p>
        </div>
      </div>

      <div class="flex flex-col gap-y-3">
        <XInput
          id="login-email"
          type="email"
          label="Email"
          placeholder="johndoe@example.com"
          variant="primary"
          autocomplete="email"
          :required="true"
          :initialShowPassword="false"
          :error="loginErrors.email"
          v-model="loginForm.email"
        />

        <XInput
          id="login-password"
          type="password"
          label="Password"
          placeholder="Password"
          variant="primary"
          autocomplete="current-password"
          :required="true"
          :initialShowPassword="false"
          :error="loginErrors.password"
          v-model="loginForm.password"
        />
      </div>

      <div class="flex items-center justify-between text-sm font-medium mt-2">
        <XCheckbox
          id="login-remember"
          text="Remember me"
          v-model="rememberMe"
        />
        <span class="text-emerald-500">Forgot Password?</span>
      </div>

      <XButton
        id="login-btn"
        text="Login"
        variant="primary"
        class="mt-3"
        @click="onSubmit"
      />
    </div>
  </div>
</template>
