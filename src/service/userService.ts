interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

let users: User[] = [
  { id: 1, name: "Rahul Sharma", email: "rahul@email.com", role: "ADMIN", status: "ACTIVE" },
  { id: 2, name: "Anita Verma", email: "anita@email.com", role: "USER", status: "ACTIVE" },
];

export default {
  getUsers(): Promise<User[]> {
    return Promise.resolve(users);
  },

  addUser(user: Partial<User>): Promise<User> {
    const newUser: User = {
      id: Date.now(),
      name: user.name || "",
      email: user.email || "",
      role: user.role || "USER",
      status: user.status || "ACTIVE",
    };
    // Note: Not pushing to local array - Vuex store is the source of truth
    return Promise.resolve(newUser);
  },
};
