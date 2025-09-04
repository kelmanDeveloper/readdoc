# Document Management System

Vue 3 приложение для управления документами с модульной архитектурой.

## Технологии

- Vue 3 (Composition API)
- Vite
- Pinia (state management)
- Axios (HTTP client)

## Установка

```bash
npm install
```

## Разработка

```bash
npm run dev
```

## Сборка

```bash
npm run build
```

## Предварительный просмотр

```bash
npm run preview
```

## Структура проекта

```
src/
├── api/           # API слой
├── components/ui/ # UI компоненты
├── composables/   # Композабл функции
├── pages/         # Страницы приложения
├── stores/        # Pinia стор
└── assets/        # Статические ресурсы
```

## Особенности

- Адаптивный дизайн
- Обработка ошибок с возможностью повтора
- Поиск документов с debounce
- Скачивание документов
- Изоляция стилей компонентов (scoped styles)