/// <reference types="vitest" />

import { mount } from "@vue/test-utils";
import PaymentTable from "../src/components/PaymentTable.vue";

const StatusBadgeStub = {
  name: "StatusBadge",
  props: ["status"],
  template: "<span />",
};

describe("PaymentTable", () => {
  it("renders empty message when no payments", () => {
    const wrapper = mount(PaymentTable, {
      props: {
        payments: [],
        emptyMessage: "Nothing here",
      },
      global: {
        stubs: { StatusBadge: StatusBadgeStub },
      },
    });

    expect(wrapper.text()).toContain("Nothing here");
  });

  it("emits view/edit/delete actions", async () => {
    const wrapper = mount(PaymentTable, {
      props: {
        payments: [
          { id: 1, userName: "Rahul", amount: 100, category: "Shopping", status: "SUCCESS", date: "2026-02-01" },
        ],
      },
      global: {
        stubs: { StatusBadge: StatusBadgeStub },
      },
    });

    const buttons = wrapper.findAll("button");
    await buttons[0].trigger("click");
    await buttons[1].trigger("click");
    await buttons[2].trigger("click");

    expect(wrapper.emitted("view")?.[0]).toEqual([1]);
    expect(wrapper.emitted("edit")?.[0]?.[0]).toMatchObject({ id: 1 });
    expect(wrapper.emitted("delete")?.[0]).toEqual([1]);
  });
});
