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
    return Promise.resolve(users.map((u) => ({ ...u })));
  },

  getUserById(id: number): Promise<User | undefined> {
    const found = users.find((u) => u.id === id);
    return Promise.resolve(found ? { ...found } : undefined);
  },

  addUser(user: Partial<User>): Promise<User> {
    if (user.email && users.some((u) => u.email === user.email)) {
      return Promise.reject(new Error("User already exists"));
    }
    const newUser: User = {
      id: Date.now(),
      name: user.name || "",
      email: user.email || "",
      role: user.role || "USER",
      status: user.status || "ACTIVE",
    };
    users.push(newUser);
    return Promise.resolve(newUser);
  },

  updateUser(updated: User): Promise<User> {
    if (users.some((u) => u.email === updated.email && u.id !== updated.id)) {
      return Promise.reject(new Error("User already exists"));
    }
    users = users.map((u) => (u.id === updated.id ? updated : u));
    return Promise.resolve(updated);
  },
};
