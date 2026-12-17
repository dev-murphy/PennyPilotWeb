export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event);
  const config = useRuntimeConfig();

  try {
    await $fetch("/api/auth/logout", {
      baseURL: config.apiBaseUrl,
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.secure?.accessToken}`,
      },
      body: {
        refreshToken: session.secure?.refreshToken,
      },
    });
  } finally {
    await clearUserSession(event);
  }

  return {
    message: "Logged out successfully",
  };
});
