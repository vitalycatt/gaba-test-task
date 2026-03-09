interface SearchInputProps {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

export const SearchInput = ({
  value,
  onChange,
  placeholder = "Поиск по имени...",
}: SearchInputProps) => (
  <input
    type="search"
    className="search-input"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    aria-label="Поиск пользователей по имени"
  />
);
