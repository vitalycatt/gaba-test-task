import type { UsersResponse } from "../types/user";

const BASE_URL = "https://dummyjson.com/users";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return response.json();
}

export async function fetchUsers(
  limit: number,
  skip: number
): Promise<UsersResponse> {
  const url = `${BASE_URL}?limit=${limit}&skip=${skip}`;
  const response = await fetch(url);
  return handleResponse<UsersResponse>(response);
}

export async function searchUsers(
  query: string,
  limit = 10,
  skip = 0
): Promise<UsersResponse> {
  const params = new URLSearchParams({ q: query });
  const url = `${BASE_URL}/search?${params}&limit=${limit}&skip=${skip}`;
  const response = await fetch(url);
  return handleResponse<UsersResponse>(response);
}
