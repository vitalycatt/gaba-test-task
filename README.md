# Каталог пользователей

Одностраничное приложение — каталог пользователей с поиском по имени и пагинацией. Данные загружаются из публичного API [DummyJSON](https://dummyjson.com/docs/users).

## Возможности

- Отображение списка пользователей (имя, email, аватар, должность)
- Поиск по имени с задержкой ввода (debounce)
- Пагинация (кнопки «Назад» / «Вперёд»)

## Стек

- React 19
- TypeScript
- Vite

## Требования

- Node.js 18+

## Запуск

```bash
npm install
npm run dev
```

Приложение откроется по адресу [http://localhost:5173](http://localhost:5173).

## Сборка

```bash
npm run build
npm run preview
```

## API

Используется [DummyJSON Users API](https://dummyjson.com/docs/users):

- `GET /users?limit=10&skip=0` — список с пагинацией
- `GET /users/search?q=...` — поиск по имени
