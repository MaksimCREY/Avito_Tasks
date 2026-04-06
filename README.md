# Avito_Tasks

Participating in the Avito internship program as a QA-engineer.

Задание 1 находится в файле-task1.txt.

Задание 2 Тесты API

## 📋 Требования
- Node.js 16+
- npm 8+

## 🚀 Установка

```bash
# Клонировать репозиторий
git clone <your-repo-url>
cd Avito_Tasks(Перейдите в папку проекта, если переход не произошел автоматически)

# Установить зависимости
npm install

🧪 Запуск тестов

npm test

# Запуск конкретной группы
npm run test:positive
npm run test:negative
npm run test:corner
npm run test:e2e

📊 Allure отчет

# Установка Allure (macOS)
brew install allure

# Запуск тестов с сохранением результатов
npm run test:allure

# Генерация и открытие отчета
npm run allure:generate
npm run allure:open


🔧 Линтинг и форматирование

# Проверка кода
npm run lint

# Автоисправление
npm run lint:fix

# Форматирование
npm run format


📁 Структура проекта
Avito_Tasks/
├── tests/
│   ├── helpers/
│   │   ├── apiClient.js      # HTTP клиент
│   │   └── dataGenerator.js  # Генерация данных
│   ├── positive.test.js      # Позитивные тесты
│   ├── negative.test.js      # Негативные тесты
│   ├── corner.test.js        # Corner cases
│   ├── e2e.test.js          # E2E сценарии
│   └── performance.test.js   # Производительность
├── TESTCASES.md              # Описание тест-кейсов
├── BUGS.md                   # Найденные дефекты
├── package.json
├── .eslintrc.js
├── .prettierrc
└── jest.config.js

🎯 Результаты
После запуска все тесты должны проходить успешно:

text
Test Suites: 5 passed, 5 total
Tests:       26 passed, 26 total
