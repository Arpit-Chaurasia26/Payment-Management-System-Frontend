import { createStore } from "vuex";
import user from "./user";
import payment from "./payment";

export default createStore({
  modules: {
    user,
    payment,
  },
});
