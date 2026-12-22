# UI-тестирование TestBoard на Playwright

Учебный проект автоматизации пользовательского интерфейса сайта [TestBoard](https://testboard.avito.com/) с использованием **JavaScript и Playwright Test**.

Проект содержит 10 UI-тестов для проверки публикации объявлений и работы избранного.

Коммит c154c9d загружен в ветку main.

## 1. Технологии

- JavaScript (ES Modules)
- Node.js 22.15+
- Playwright Test 1.64.0
- Chromium
- REST API TestBoard

## 2. Структура проекта

```text
web-tests-student/
├── configs/
│   └── environment.js
├── fixtures/
│   └── auth.fixture.js
├── helpers/
│   ├── auth.js
│   └── advertisements.js
├── pages/
│   ├── basePage.js
│   ├── favoritesPage.js
│   ├── mainPage.js
│   ├── profilePage.js
│   └── loginPopupPage.js
├── tests/
│   ├── create/
│   │   ├── emptyForm.spec.js
│   │   ├── guestRedirect.spec.js
│   │   ├── invalidPrice.spec.js
│   │   ├── invalidQuantity.spec.js
│   │   └── publishAdvertisement.spec.js
│   ├── favorites/
│   │   ├── addToFavorites.spec.js
│   │   ├── emptyFavorites.spec.js
│   │   ├── persistenceFavorites.spec.js
│   │   ├── removeFromFavorites.spec.js
│   │   └── searchFavorites.spec.js
│   └── practice/
│       └── login.spec.js
├── assets/
│   └── test-photo.png
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## 3. Архитектура

В проекте используется паттерн Page Object Model (POM).

**pages/** — классы страниц. Содержат локаторы и методы взаимодействия с элементами интерфейса.

**helpers/** — вспомогательные функции для авторизации через API, создания и удаления тестовых объявлений.

**fixtures/** — фикстуры Playwright. Фикстура `authedPage` выполняет авторизацию через API и подготавливает авторизованную страницу.

**configs/** — настройки окружения и загрузка учётных данных.

**tests/** — автоматизированные тестовые сценарии. Тесты содержат действия пользователя и проверки ожидаемого результата.

Для лабораторных сценариев используется стандартная фикстура `page`, поэтому браузерные тесты избранного выполняются без авторизации. Тестовые объявления предварительно создаются через API от имени учебного пользователя.

## 4. Установка проекта

Требования:
- Node.js версии 22.15 или новее.
- Git.

Клонирование репозитория:

```bash
git clone https://github.com/taisiya1906-dev/web-tests-student.git
cd web-tests-student
```

Установка зависимостей:

```bash
npm ci
```

Установка браузера Chromium:

```bash
npx playwright install chromium
```

## 5. Настройка окружения

Создайте локальный файл `.env` на основе `.env.example`.

Пример:

```env
BASE_URL=https://testboard.avito.com
E2E_USER_EMAIL=your_email@example.com
E2E_USER_PASSWORD=your_password
```

Укажите данные своего учебного аккаунта TestBoard.

Файл `.env` не должен попадать в Git. Для передачи настроек используется `.env.example` без реальных паролей и токенов.

## 6. Реализованные сценарии

### Часть 1. Добавление объявления

1. Проверка ошибок при отправке пустой формы.
2. Перенаправление гостя на страницу авторизации при попытке создания объявления.
3. Проверка ограничения максимальной цены — 1 000 000 ₽.
4. Проверка ограничения количества — 100 штук.
5. Позитивный сценарий публикации объявления с фотографией, поиском в каталоге и проверкой карточки.

### Часть 2. Работа с избранным

6. Проверка пустого списка избранного для гостя.
7. Добавление объявления в избранное и проверка карточки.
8. Проверка сохранения избранного после обновления страницы.
9. Удаление объявления из избранного и проверка состояния сердечка в каталоге.
10. Поиск по избранному: проверка отсутствия результатов и восстановление карточек после очистки поиска.

## 7. Запуск тестов

Запуск всех тестов проекта:

```bash
npx playwright test
```

Запуск только лабораторной работы:

```bash
npx playwright test tests/create tests/favorites
```

Запуск отдельной части:

```bash
npx playwright test tests/create
npx playwright test tests/favorites
```

Запуск конкретного теста:

```bash
npx playwright test tests/favorites/addToFavorites.spec.js
```

Запуск с отображением браузера:

```bash
npx playwright test --headed
```

Запуск в режиме отладки:

```bash
npx playwright test --debug
```

## 8. Проверка стабильности

Для проверки стабильности лабораторных тестов используется тройной повторный запуск:

```bash
npx playwright test tests/create tests/favorites --workers=1 --repeat-each=3
```

Ожидаемый результат — 30 успешных запусков.

## 9. HTML-отчёт и диагностика

Открыть HTML-отчёт:

```bash
npx playwright show-report
```

Playwright сохраняет результаты выполнения, скриншоты ошибок и trace в директории `test-results/` и `playwright-report/`.

Для просмотра trace:

```bash
npx playwright show-trace путь
