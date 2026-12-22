import { defineStore } from "pinia";
import type { Currency } from "~~/shared/types/api/currency";
import type { ModalType } from "~~/shared/types/store";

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
      },
      modalOpen: "" as ModalType
    };
  },
  actions: {
    toggleModal(type: ModalType) {
      this.modalOpen = type === this.modalOpen ? "" : type;
    }
  },
  getters: {},
});
