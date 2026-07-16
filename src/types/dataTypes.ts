export type User = {
  id: number;
  name: string;
  email: string;
  age: number;  
};

export type UserResponse = {
  success: boolean;
  message: string;
  data?: User | User[];
};

export type IdParam = {
  id: string;
};

export type CreateUserBody = {
  name: string;
  email: string;
  age: number;
};

export type UpdateUserBody = {
  name?: string;
  email?: string;
  age?: number;
};

