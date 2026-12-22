import { defineStore } from "pinia";
import type { Currency } from "~~/shared/types/api/currency";

export const useAppStore = defineStore("app", {
  state: () => {
    return {
      name: "Penny Pilot",
      user: {
        isNewUser: false,
      },
      currencies: [] as Currency[],
      currency: {
        default: "JMD",
        current: "JMD"
      }
    };
  },
  actions: {},
  getters: {},
});
