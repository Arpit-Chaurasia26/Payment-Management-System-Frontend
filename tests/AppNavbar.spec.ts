/// <reference types="vitest" />

import { mount } from "@vue/test-utils";
import AppNavbar from "../src/components/AppNavbar.vue";

describe("AppNavbar", () => {
  it("renders app title", () => {
    const wrapper = mount(AppNavbar, {
      global: {
        stubs: {
          RouterLink: { template: "<a><slot /></a>" },
        },
      },
    });

    expect(wrapper.text()).toContain("PayFlow Admin");
  });

  it("has users and payments links", () => {
    const wrapper = mount(AppNavbar, {
      global: {
        stubs: {
          RouterLink: { template: "<a><slot /></a>" },
        },
      },
    });

    const links = wrapper.findAll("a");
    expect(links.length).toBeGreaterThanOrEqual(2);
  });
});
