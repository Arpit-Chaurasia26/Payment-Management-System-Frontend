/// <reference types="vitest" />

import { mount } from "@vue/test-utils";
import { createStore } from "vuex";
import PaymentForm from "../src/views/PaymentForm.vue";

const createVuexStore = () =>
  createStore({
    modules: {
      payment: {
        namespaced: true,
        state: () => ({ payments: [] }),
        actions: {
          addPayment: vi.fn(),
          updatePayment: vi.fn(),
        },
      },
      user: {
        namespaced: true,
        state: () => ({ users: [{ id: 1, name: "Rahul Sharma" }] }),
        actions: {
          fetchUsers: vi.fn(),
        },
      },
    },
  });

describe("PaymentForm", () => {
  it("renders create mode by default", () => {
    const store = createVuexStore();
    const wrapper = mount(PaymentForm, {
      global: {
        plugins: [store],
        stubs: {
          RouterLink: { template: "<a><slot /></a>" },
        },
        mocks: {
          $route: { params: {} },
          $router: { push: vi.fn() },
        },
      },
    });

    expect(wrapper.text()).toContain("Create Payment");
  });

  it("shows validation error for invalid amount", async () => {
    const store = createVuexStore();
    const wrapper = mount(PaymentForm, {
      global: {
        plugins: [store],
        stubs: {
          RouterLink: { template: "<a><slot /></a>" },
        },
        mocks: {
          $route: { params: {} },
          $router: { push: vi.fn() },
        },
      },
    });

    const vm = wrapper.vm as any;
    vm.payment.userName = "Rahul Sharma";
    vm.payment.category = "Shopping";
    vm.payment.amount = 0;

    await wrapper.find("form").trigger("submit.prevent");

    expect(wrapper.text()).toContain("Amount must be greater than 0");
  });
});
