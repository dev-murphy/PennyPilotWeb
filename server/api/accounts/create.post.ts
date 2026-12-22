import type { AccountResponse } from "~~/shared/types/api/account";

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event);
  const body = await readBody(event);
  const config = useRuntimeConfig();

  const result = await $fetch<AccountResponse>("/api/accounts", {
    baseURL: config.apiBaseUrl,
    method: "POST",
    headers: {
      Authorization: `Bearer ${session.secure?.accessToken}`,
    },
    body,
  });

  return result;
});
