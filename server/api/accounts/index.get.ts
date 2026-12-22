import type { AccountResponse } from "~~/shared/types/api/account";

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event);
  const { apiBaseUrl } = useRuntimeConfig();

  return await $fetch<AccountResponse[]>("/api/accounts", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${session.secure?.accessToken}`
    },
    baseURL: apiBaseUrl,
  })
});