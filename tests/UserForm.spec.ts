/// <reference types="vitest" />

import { mount } from "@vue/test-utils";
import { createStore } from "vuex";
import UserForm from "../src/views/UserForm.vue";

const createVuexStore = (users = []) =>
  createStore({
    modules: {
      user: {
        namespaced: true,
        state: () => ({ users }),
        actions: {
          addUser: vi.fn(),
          updateUser: vi.fn(),
          fetchUsers: vi.fn(),
        },
      },
    },
  });

describe("UserForm", () => {
  it("renders create mode by default", () => {
    const store = createVuexStore();
    const wrapper = mount(UserForm, {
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

    expect(wrapper.text()).toContain("Create User");
  });

  it("pre-fills data in edit mode", async () => {
    const store = createVuexStore([
      { id: 7, name: "Anita Verma", email: "anita@email.com", role: "USER", status: "ACTIVE" },
    ]);

    const wrapper = mount(UserForm, {
      global: {
        plugins: [store],
        stubs: {
          RouterLink: { template: "<a><slot /></a>" },
        },
        mocks: {
          $route: { params: { id: "7" } },
          $router: { push: vi.fn() },
        },
      },
    });

    await wrapper.vm.$nextTick();
    const vm = wrapper.vm as any;

    expect(vm.user.name).toBe("Anita Verma");
    expect(wrapper.text()).toContain("Edit User");
  });
});
