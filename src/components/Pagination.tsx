interface PaginationProps {
  page: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  page,
  total,
  limit,
  onPageChange,
}: PaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(total / limit));

  if (totalPages <= 1) {
    return null;
  }

  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <nav className="pagination" aria-label="Пагинация">
      <button
        type="button"
        className="pagination__btn"
        disabled={!canPrev}
        onClick={() => onPageChange(page - 1)}
        aria-label="Предыдущая страница"
      >
        Назад
      </button>

      <span className="pagination__info">
        {page} / {totalPages}
      </span>

      <button
        type="button"
        className="pagination__btn"
        disabled={!canNext}
        onClick={() => onPageChange(page + 1)}
        aria-label="Следующая страница"
      >
        Вперёд
      </button>
    </nav>
  );
};
