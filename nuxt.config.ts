// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ["@nuxt/fonts", "@pinia/nuxt", "nuxt-auth-utils", "@nuxt/image"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    dir: "assets/images",
  },
  typescript: {
    typeCheck: true,
  },
  fonts: {
    families: [
      { name: "Inter", provider: "google" },
      { name: "Geist Mono", provider: "google"}
    ],
  },
  pinia: {
    storesDirs: [],
  },
  runtimeConfig: {
    apiBaseUrl: process.env.API_BASE_URL,
    sessionSecret: process.env.SESSION_SECRET,
    session: {
      maxAge: 60 * 60 * 24 * 30,
      cookie: {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
      },
    },
  },
});
