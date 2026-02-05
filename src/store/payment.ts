import paymentService from "../service/paymentService";

interface Payment {
  id: number;
  userName: string;
  amount: number;
  category: string;
  status: string;
  date: string;
}

interface PaymentState {
  payments: Payment[];
}

export default {
  namespaced: true,

  state: (): PaymentState => ({
    payments: [],
  }),

  mutations: {
    SET_PAYMENTS(state: PaymentState, payments: Payment[]): void {
      state.payments = payments;
    },
    ADD_PAYMENT(state: PaymentState, payment: Payment): void {
      state.payments.push(payment);
    },
    UPDATE_PAYMENT(state: PaymentState, updated: Payment): void {
      const i = state.payments.findIndex((p: Payment) => p.id === updated.id);
      if (i !== -1) state.payments[i] = updated;
    },
    DELETE_PAYMENT(state: PaymentState, id: number): void {
      state.payments = state.payments.filter((p: Payment) => p.id !== id);
    },
  },

  actions: {
    async fetchPayments({ commit }: any): Promise<void> {
      const data = await paymentService.getPayments();
      commit("SET_PAYMENTS", data);
    },
    async addPayment({ commit }: any, payment: Payment): Promise<void> {
      const newPay = await paymentService.addPayment(payment);
      commit("ADD_PAYMENT", newPay);
    },
    async updatePayment({ commit }: any, payment: Payment): Promise<void> {
      const updated = await paymentService.updatePayment(payment);
      commit("UPDATE_PAYMENT", updated);
    },
    async deletePayment({ commit }: any, id: number): Promise<void> {
      await paymentService.deletePayment(id);
      commit("DELETE_PAYMENT", id);
    },
  },
};
