# 🌃 RPM Helper WebApp

Telegram WebApp для RPM Helper бота с красивым Night City интерфейсом.

## 📁 Структура

```
webapp/
├── index.html  - Главная страница WebApp
├── style.css   - Стили (Cyberpunk/Night City)
├── app.js      - Логика приложения
└── README.md   - Документация
```

## 🚀 Как подключить WebApp к боту

### Вариант 1: Локальный сервер (для тестирования)

1. Установи `http-server`:
```bash
npm install -g http-server
```

2. Запусти сервер в папке webapp:
```bash
cd webapp
http-server -p 8080
```

3. Используй ngrok для публичного URL:
```bash
ngrok http 8080
```

4. Скопируй HTTPS URL из ngrok и обнови в `bot.js`:
```javascript
web_app: { url: 'https://ваш-ngrok-url.ngrok.io/index.html' }
```

### Вариант 2: GitHub Pages (бесплатный хостинг)

1. Создай репозиторий на GitHub
2. Загрузи папку `webapp` в репозиторий
3. Включи GitHub Pages в настройках репозитория
4. Используй URL: `https://username.github.io/repo-name/index.html`
5. Обнови URL в `bot.js`

### Вариант 3: Vercel/Netlify (рекомендуется)

1. Зарегистрируйся на Vercel.com или Netlify.com
2. Подключи репозиторий или загрузи папку `webapp`
3. Получи HTTPS URL
4. Обнови URL в `bot.js`

## ⚙️ Настройка бота

В файле `bot.js` найди строку:
```javascript
web_app: { url: 'https://ваш-домен.com/webapp/index.html' }
```

Замени на свой URL.

## 🎨 Особенности WebApp

- ✅ Адаптивный дизайн
- ✅ Тёмная тема Night City/Cyberpunk
- ✅ Плавные анимации
- ✅ Haptic Feedback (вибрация)
- ✅ Интеграция с Telegram темой
- ✅ Копирование в буфер обмена
- ✅ Отправка прямо в чат
- ✅ Автоподстановка пола
- ✅ Детальные RP-заготовки

## 📱 Как использовать

1. Открой бота в Telegram
2. Нажми "🌃 Открыть WebApp"
3. Выбери пол персонажа
4. Выбери категорию "💪 Упражнения"
5. Выбери упражнение
6. Введи количество
7. Нажми "✨ Создать RP"
8. Скопируй или отправь в чат!

## 🔧 Технологии

- HTML5
- CSS3 (Gradients, Animations)
- JavaScript (Telegram WebApp API)
- Telegram Bot API

## 🌟 Преимущества WebApp

- Красивый интерфейс
- Быстрая работа
- Удобная навигация
- Визуальная обратная связь
- Работает на всех устройствах
- Не требует установки

---

**Создано для RP-сообщества** 🎭
