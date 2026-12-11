# AI Learning Hub

AI Learning Hub — демонстрационный MVP платформы для обучения с использованием искусственного интеллекта.

Приложение позволяет пользователю изучить учебный материал, отправить собственный ответ на задание и получить персональную обратную связь от AI. Анализ включает оценку выполнения задания, сильные стороны, области для улучшения и рекомендации по дальнейшему обучению.

Проект разработан как самостоятельный MVP в рамках тестового задания для SOFIA AI.

## Основные возможности

- Просмотр учебного материала.
- Отправка ответа на учебное задание.
- AI-анализ ответа с использованием Google Gemini.
- Структурированная обратная связь на русском языке.
- Оценка выполнения задания:
  - Completed — выполнено.
  - Partially completed — выполнено частично.
  - Needs revision — требуется доработка.
- Отображение сильных сторон и областей для улучшения.
- Персональные рекомендации и следующий шаг обучения.
- История отправленных ответов и результатов AI-анализа.
- Просмотр результатов предыдущих попыток.
- Сохранение истории в браузере между перезапусками приложения.

## Технологический стек

### Backend
- C#
- .NET 10 / ASP.NET Core Web API
- Dependency Injection
- HttpClient
- Swagger / OpenAPI
- Google Gemini API

### Frontend
- React 19
- TypeScript
- Vite
- Material UI (MUI)
- Axios

### AI
- Google Gemini API
- Модель настраивается через конфигурацию приложения.
- Ответ AI возвращается в структурированном формате и преобразуется в модель обратной связи.

## Архитектура

Проект разделён на два независимых приложения: Backend API и Frontend.

```text
┌──────────────────────────────┐
│          React UI            │
│      React + TypeScript      │
│         Material UI          │
└──────────────┬───────────────┘
               │ HTTP / REST
               ▼
┌──────────────────────────────┐
│       ASP.NET Core API       │
│                              │
│  LessonsController           │
│  FeedbackController          │
│                              │
│  LessonService               │
│  AiFeedbackService           │
│  GeminiClient                │
└──────────────┬───────────────┘
               │ HTTPS
               ▼
┌──────────────────────────────┐
│       Google Gemini API      │
│                              │
│     AI response analysis     │
└──────────────────────────────┘

Frontend:
- Displays AI feedback.
- Stores learning history in localStorage.
```

### Backend structure

```text
backend/AILearningHub.Api/
├── Controllers/
│   ├── FeedbackController.cs
│   └── LessonsController.cs
├── DTOs/
│   ├── FeedbackResponse.cs
│   └── SubmitAnswerRequest.cs
├── Models/
│   ├── Lesson.cs
│   └── AI/
│       └── AiFeedback.cs
├── Options/
│   └── AiOptions.cs
├── Properties/
│   └── launchSettings.json
├── Services/
│   ├── AI/
│   │   ├── AiFeedbackService.cs
│   │   └── GeminiClient.cs
│   ├── Interfaces/
│   │   ├── IFeedbackGenerator.cs
│   │   ├── IGeminiClient.cs
│   │   └── ILessonService.cs
│   └── LessonService.cs
└── Program.cs
```

### Frontend structure

```text
frontend/
├── public/
├── src/
│   ├── api/
│   │   ├── axios.ts
│   │   ├── feedback.ts
│   │   ├── historyStorage.ts
│   │   └── lessons.ts
│   ├── assets/
│   ├── components/
│   │   ├── feedback/
│   │   └── layout/
│   ├── pages/
│   ├── theme/
│   ├── types/
│   │   ├── feedback.ts
│   │   ├── history.ts
│   │   └── lesson.ts
│   ├── App.tsx
│   └── main.tsx
└── package.json
```

## AI feedback structure

AI-анализ возвращается в виде структурированного объекта:

- `summary` — общий результат анализа.
- `completionStatus` — статус выполнения задания.
- `strengths` — сильные стороны ответа.
- `improvementAreas` — области, требующие улучшения.
- `recommendations` — рекомендации по дальнейшему развитию.
- `nextStep` — следующий рекомендуемый шаг.

Это позволяет отображать результат в отдельных UI-разделах, а не показывать пользователю один большой текстовый ответ.

## Хранение данных

В рамках MVP база данных не используется.

- Учебные материалы предоставляются Backend API.
- История попыток и AI-результатов хранится на стороне браузера в `localStorage`.
- Для хранения истории используется ключ `ai.learningHistory`.
- Сохраняются последние 20 попыток.

Такое решение позволяет продемонстрировать основной пользовательский сценарий без дополнительной инфраструктуры и настройки базы данных.

В дальнейшем хранение можно перенести на Backend с использованием SQL Server или PostgreSQL, добавив пользовательские аккаунты и синхронизацию прогресса между устройствами.

## Требования

Перед запуском необходимо установить:

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [Node.js](https://nodejs.org/) (рекомендуется LTS)
- npm
- API Key для [Google Gemini](https://aistudio.google.com/apikey)

## Настройка и запуск

### 1. Настройка Gemini API Key

В корне Backend-проекта выполните:

```powershell
dotnet user-secrets set "Ai:ApiKey" "YOUR_GEMINI_API_KEY" --project backend/AILearningHub.Api/AILearningHub.Api.csproj
```

Замените `YOUR_GEMINI_API_KEY` на собственный ключ.

API Key хранится в .NET User Secrets и не должен попадать в Git или публичный репозиторий.

Модель и базовый URL API настраиваются в `appsettings.json` в секции `Ai`.

### 2. Запуск Backend

Из корневой папки проекта:

```powershell
dotnet restore AILearningHub.slnx
dotnet run --project backend/AILearningHub.Api/AILearningHub.Api.csproj --launch-profile https
```

После запуска API будет доступен по адресу:

- API: https://localhost:7145/api
- Swagger UI: https://localhost:7145/swagger

### 3. Настройка Frontend

В папке `frontend` создайте файл `.env.local`:

```env
VITE_API_BASE_URL=https://localhost:7145/api
```

Если файл уже существует, проверьте, что в нём указан правильный адрес Backend API.

### 4. Запуск Frontend

Откройте второй терминал:

```powershell
cd frontend
npm install
npm run dev
```

Frontend будет доступен по адресу:

http://localhost:5173

### 5. Проверка работы

1. Откройте приложение в браузере.
2. Просмотрите доступный учебный материал.
3. Введите ответ на задание.
4. Отправьте ответ на AI-анализ.
5. Изучите полученную обратную связь.
6. Откройте историю попыток.
7. Просмотрите результаты предыдущих ответов.
8. Обновите страницу и убедитесь, что история сохранилась.

## Ограничения текущего MVP

Текущая версия ориентирована на демонстрацию основного пользовательского сценария.

- В демонстрационном сценарии доступен один учебный урок.
- Нет регистрации и авторизации пользователей.
- Нет централизованного хранения прогресса.
- История сохраняется локально в браузере.
- Нет административного интерфейса для управления уроками.

Эти ограничения являются осознанными решениями в рамках ограниченного времени разработки. Архитектура позволяет развивать проект в дальнейшем.

## Возможные направления развития

- Добавление полноценной программы обучения с несколькими уроками.
- Сохранение прогресса на Backend.
- Пользовательские аккаунты и персональные траектории обучения.
- Аналитика прогресса и динамики развития навыков.
- Адаптация сложности заданий на основе предыдущих результатов.
- Интеграция дополнительных AI-провайдеров.
- Административный интерфейс для управления учебными материалами.