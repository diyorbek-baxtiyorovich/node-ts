import type { CreateUserBody, UpdateUserBody, User } from "../types/dataTypes.js";

const users: User[] = [
  { id: 1, name: "John Doe", email: "john.doe@example.com", age: 30 },
  { id: 2, name: "Jane Smith", email: "jane.smith@example.com", age: 25 },
];

export const UserModel = {
  findAll: (): User[] => users,

  findById: (id: number): User | undefined =>
    users.find((user) => user.id === id),

  create: (input: CreateUserBody): User => {
    const id = users.length
      ? Math.max(...users.map((user) => user.id)) + 1
      : 1;
    const user = { id, ...input };
    users.push(user);
    return user;
  },

  update: (id: number, input: UpdateUserBody): User | undefined => {
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) return undefined;

    users[index] = { ...users[index], ...input };
    return users[index];
  },
};
