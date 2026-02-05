interface Payment {
  id: number;
  userName: string;
  amount: number;
  category: string;
  status: string;
  date: string;
}

let payments: Payment[] = [
  { id: 1, userName: "Rahul Sharma", amount: 5000, category: "Subscription", status: "SUCCESS", date: "2026-02-01" },
  { id: 2, userName: "Anita Verma", amount: 1200, category: "Shopping", status: "PENDING", date: "2026-02-02" },
];

export default {
  getPayments(): Promise<Payment[]> {
    return Promise.resolve(payments);
  },

  getPaymentById(id: number): Promise<Payment | undefined> {
    return Promise.resolve(payments.find(p => p.id === id));
  },

  addPayment(payment: Partial<Payment>): Promise<Payment> {
    const newPayment: Payment = {
      id: Date.now(),
      userName: payment.userName || "",
      amount: payment.amount || 0,
      category: payment.category || "",
      status: payment.status || "PENDING",
      date: new Date().toISOString().split("T")[0] || "",
    };
    // Note: Not pushing to local array - Vuex store is the source of truth
    return Promise.resolve(newPayment);
  },

  updatePayment(updated: Payment): Promise<Payment> {
    // Note: Not updating local array - Vuex store is the source of truth
    return Promise.resolve(updated);
  },

  deletePayment(id: number): Promise<void> {
    // Note: Not filtering local array - Vuex store is the source of truth
    return Promise.resolve();
  },
};
