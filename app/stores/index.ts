import { defineStore } from "pinia";

export const useAppStore = defineStore("app", {
  state: () => {
    return {
      name: "Penny Pilot",
      user: {
        isNewUser: false,
      }
    };
  },
  actions: {},
  getters: {},
});
