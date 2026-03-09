export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  phone?: string;
  company?: {
    title: string;
  };
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
