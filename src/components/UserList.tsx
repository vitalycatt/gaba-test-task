import type { User } from "../types/user";
import { UserCard } from "./UserCard";

interface UserListProps {
  users: User[];
  loading: boolean;
  error: string | null;
}

export const UserList = ({ users, loading, error }: UserListProps) => {
  if (error) {
    return (
      <div className="user-list-message user-list-message--error" role="alert">
        {error}
      </div>
    );
  }

  if (loading) {
    return (
      <div className="user-list-message user-list-message--loading">
        Загрузка…
      </div>
    );
  }

  if (users.length === 0) {
    return <div className="user-list-message">Пользователи не найдены</div>;
  }

  return (
    <ul className="user-list">
      {users.map((user) => (
        <li key={user.id}>
          <UserCard user={user} />
        </li>
      ))}
    </ul>
  );
};
