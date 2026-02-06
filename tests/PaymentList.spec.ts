/// <reference types="vitest" />

import { shallowMount } from "@vue/test-utils";
import { createStore } from "vuex";
import PaymentList from "../src/views/PaymentList.vue";

const createVuexStore = (payments = []) =>
  createStore({
    modules: {
      payment: {
        namespaced: true,
        state: () => ({ payments }),
        actions: {
          fetchPayments: vi.fn(),
          deletePayment: vi.fn(),
        },
      },
    },
  });

const PaymentTableStub = {
  name: "PaymentTable",
  props: ["payments", "emptyMessage"],
  template: "<div />",
};

describe("PaymentList", () => {
  it("shows not found message when searching by missing ID", async () => {
    const store = createVuexStore([
      { id: 1, userName: "Rahul Sharma", amount: 100, category: "Shopping", status: "SUCCESS", date: "2026-02-01" },
    ]);

    const wrapper = shallowMount(PaymentList, {
      global: {
        plugins: [store],
        stubs: {
          PaymentTable: PaymentTableStub,
          RouterLink: { template: "<a><slot /></a>" },
        },
        mocks: {
          $router: { push: vi.fn() },
        },
      },
    });

    await wrapper.setData({ searchId: "999" });

    const table = wrapper.findComponent({ name: "PaymentTable" });
    expect(table.props("payments")).toHaveLength(0);
    expect(table.props("emptyMessage")).toBe("Payment not found");
  });

  it("navigates to detail view", () => {
    const store = createVuexStore();
    const push = vi.fn();

    const wrapper = shallowMount(PaymentList, {
      global: {
        plugins: [store],
        stubs: {
          PaymentTable: PaymentTableStub,
          RouterLink: { template: "<a><slot /></a>" },
        },
        mocks: {
          $router: { push },
        },
      },
    });

    wrapper.vm.goToDetail(5);
    expect(push).toHaveBeenCalledWith("/payments/5");
  });
});
