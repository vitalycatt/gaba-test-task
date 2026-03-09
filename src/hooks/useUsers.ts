import { useState, useEffect, useRef } from "react";
import type { User } from "../types/user";
import { fetchUsers, searchUsers } from "../api/users";

const LIMIT = 10;

export const useUsers = (debouncedQuery: string) => {
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const prevQueryRef = useRef(debouncedQuery);

  const skip = (page - 1) * LIMIT;

  useEffect(() => {
    const queryChanged = prevQueryRef.current !== debouncedQuery;
    if (queryChanged) {
      prevQueryRef.current = debouncedQuery;
      setPage(1);
    }

    const skipForFetch = queryChanged ? 0 : skip;
    let cancelled = false;
    setLoading(true);
    setError(null);

    const doFetch = async () => {
      try {
        const data = debouncedQuery.trim()
          ? await searchUsers(debouncedQuery.trim(), LIMIT, skipForFetch)
          : await fetchUsers(LIMIT, skipForFetch);
        if (!cancelled) {
          setUsers(data.users);
          setTotal(data.total);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Ошибка загрузки");
          setUsers([]);
          setTotal(0);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    doFetch();
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, page]);

  return {
    page,
    users,
    total,
    error,
    loading,
    setPage,
    limit: LIMIT,
  };
};
