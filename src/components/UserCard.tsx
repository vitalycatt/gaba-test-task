import type { User } from "../types/user";

interface UserCardProps {
  user: User;
}

export const UserCard = ({ user }: UserCardProps) => {
  const fullName = `${user.firstName} ${user.lastName}`.trim();

  return (
    <article className="user-card">
      <img
        src={user.image}
        alt=""
        className="user-card__avatar"
        width={64}
        height={64}
        loading="lazy"
      />

      <div className="user-card__body">
        <h2 className="user-card__name">{fullName}</h2>

        <a href={`mailto:${user.email}`} className="user-card__email">
          {user.email}
        </a>

        {user.company?.title && (
          <p className="user-card__title">{user.company.title}</p>
        )}
      </div>
    </article>
  );
};
