import type { Currency } from "~~/shared/types/api/currency";

export default defineEventHandler(async () => {
  const config = useRuntimeConfig();
  
  const response = await $fetch<Currency[]>('/api/currencies', {
    method: "GET",
    baseURL: config.apiBaseUrl
  });

  return response;
}); 