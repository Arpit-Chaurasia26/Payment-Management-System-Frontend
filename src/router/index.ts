import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

import UserList from "../views/UserList.vue";
import UserForm from "../views/UserForm.vue";

import PaymentList from "../views/PaymentList.vue";
import PaymentForm from "../views/PaymentForm.vue";
import PaymentDetail from "../views/PaymentDetail.vue";

const routes: RouteRecordRaw[] = [
  // Default
  {
    path: "/",
    redirect: "/payments",
  },

  // User Routes
  {
    path: "/users",
    component: UserList,
  },
  {
    path: "/users/new",
    component: UserForm,
  },
  {
    path: "/users/edit/:id",
    component: UserForm,
    props: true,
  },

  // Payment Routes
  {
    path: "/payments",
    component: PaymentList,
  },
  {
    path: "/payments/new",
    component: PaymentForm,
  },
  {
    path: "/payments/edit/:id",
    component: PaymentForm,
    props: true,
  },
  {
    path: "/payments/:id",
    component: PaymentDetail,
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
