/// <reference types="vitest" />

import { shallowMount } from "@vue/test-utils";
import { createStore } from "vuex";
import UserList from "../src/views/UserList.vue";

const createVuexStore = (users = []) =>
  createStore({
    modules: {
      user: {
        namespaced: true,
        state: () => ({ users }),
        actions: {
          fetchUsers: vi.fn(),
        },
      },
    },
  });

const StatusBadgeStub = {
  name: "StatusBadge",
  props: ["status"],
  template: "<span />",
};

describe("UserList", () => {
  it("shows not found when searching missing ID", async () => {
    const store = createVuexStore([
      { id: 1, name: "Rahul", email: "r@email.com", role: "USER", status: "ACTIVE" },
    ]);

    const wrapper = shallowMount(UserList, {
      global: {
        plugins: [store],
        stubs: {
          StatusBadge: StatusBadgeStub,
          RouterLink: { template: "<a><slot /></a>" },
        },
      },
    });

    await wrapper.setData({ searchId: "999" });

    expect(wrapper.text()).toContain("User not found");
  });

  it("filters by user ID", async () => {
    const store = createVuexStore([
      { id: 1, name: "Rahul", email: "r@email.com", role: "USER", status: "ACTIVE" },
      { id: 2, name: "Anita", email: "a@email.com", role: "ADMIN", status: "ACTIVE" },
    ]);

    const wrapper = shallowMount(UserList, {
      global: {
        plugins: [store],
        stubs: {
          StatusBadge: StatusBadgeStub,
          RouterLink: { template: "<a><slot /></a>" },
        },
      },
    });

    await wrapper.setData({ searchId: "2" });

    expect(wrapper.text()).toContain("Anita");
    expect(wrapper.text()).not.toContain("Rahul");
  });
});
