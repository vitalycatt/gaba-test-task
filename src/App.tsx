import { useState } from "react";
import { useUsers } from "./hooks/useUsers";
import { UserList } from "./components/UserList";
import { Pagination } from "./components/Pagination";
import { SearchInput } from "./components/SearchInput";
import { useDebouncedValue } from "./hooks/useDebouncedValue";

const SEARCH_DEBOUNCE_MS = 350;

const App = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebouncedValue(searchQuery, SEARCH_DEBOUNCE_MS);
  const { users, total, loading, error, page, setPage, limit } =
    useUsers(debouncedQuery);

  console.log(searchQuery, debouncedQuery);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Каталог пользователей</h1>

        <SearchInput value={searchQuery} onChange={setSearchQuery} />
      </header>

      <main className="app-main">
        <UserList users={users} loading={loading} error={error} />

        <Pagination
          page={page}
          total={total}
          limit={limit}
          onPageChange={setPage}
        />
      </main>
    </div>
  );
};

export default App;
