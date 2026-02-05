import userService from "../service/userService";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

interface UserState {
  users: User[];
}

export default {
  namespaced: true,

  state: (): UserState => ({
    users: [],
  }),

  mutations: {
    SET_USERS(state: UserState, users: User[]): void {
      state.users = users;
    },
    ADD_USER(state: UserState, user: User): void {
      state.users.push(user);
    },
  },

  actions: {
    async fetchUsers({ commit }: any): Promise<void> {
      const users = await userService.getUsers();
      commit("SET_USERS", users);
    },
    async addUser({ commit }: any, user: User): Promise<void> {
      const newUser = await userService.addUser(user);
      commit("ADD_USER", newUser);
    },
  },
};
