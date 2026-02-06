/// <reference types="vitest" />

import { mount } from "@vue/test-utils";
import { createStore } from "vuex";
import PaymentDetail from "../src/views/PaymentDetail.vue";

const createVuexStore = (payments = []) =>
  createStore({
    modules: {
      payment: {
        namespaced: true,
        state: () => ({ payments }),
      },
    },
  });

describe("PaymentDetail", () => {
  it("renders payment details when found", () => {
    const store = createVuexStore([
      { id: 1, userName: "Rahul Sharma", amount: 500, category: "Shopping", status: "SUCCESS", date: "2026-02-01" },
    ]);

    const wrapper = mount(PaymentDetail, {
      global: {
        plugins: [store],
        stubs: {
          RouterLink: { template: "<a><slot /></a>" },
        },
        mocks: {
          $route: { params: { id: "1" } },
        },
      },
    });

    expect(wrapper.text()).toContain("Payment Details");
    expect(wrapper.text()).toContain("Rahul Sharma");
  });

  it("shows not found message when payment missing", () => {
    const store = createVuexStore([]);

    const wrapper = mount(PaymentDetail, {
      global: {
        plugins: [store],
        stubs: {
          RouterLink: { template: "<a><slot /></a>" },
        },
        mocks: {
          $route: { params: { id: "999" } },
        },
      },
    });

    expect(wrapper.text()).toContain("Payment not found");
  });
});
