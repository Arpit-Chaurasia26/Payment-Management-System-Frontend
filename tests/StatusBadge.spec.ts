/// <reference types="vitest" />

import { mount } from "@vue/test-utils";
import StatusBadge from "../src/components/StatusBadge.vue";

describe("StatusBadge", () => {
  it("applies success class for SUCCESS", () => {
    const wrapper = mount(StatusBadge, {
      props: { status: "SUCCESS" },
    });

    expect(wrapper.classes()).toContain("success");
  });

  it("applies blocked class for BLOCKED", () => {
    const wrapper = mount(StatusBadge, {
      props: { status: "BLOCKED" },
    });

    expect(wrapper.classes()).toContain("blocked");
  });
});
