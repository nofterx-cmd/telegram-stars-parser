# 📱 Telegram Stars Parser - Полный сервис для парсинга звёзд

Профессиональный сервис для анализа Telegram Stars из чужих каналов и чатов. Парсит звёзды, доноров, посты и создаёт подробные статистики.

## ✨ Возможности

- 🔐 **Безопасная авторизация** через MTProto (прямое подключение к Telegram)
- 📊 **Подробная статистика** по звёздам, постам и пользователям
- 🔍 **Парсинг любых каналов** (не только своих)
- 📈 **Графики и диаграммы** в реальном времени
- 💾 **Экспорт данных** в JSON/CSV
- 🔄 **История обновлений** всех событий
- 🎯 **Фильтрация** по датам, пользователям, постам
- 📱 **Мобильная версия** с полным функционалом
- 🌙 **Тёмная тема** с glass-morphism дизайном

## 🚀 Быстрый старт

### Локально (для разработки)

```bash
# Установите зависимости
npm install

# Запустите фронтенд (Vite)
npm run dev

# В другом терминале запустите backend
npm run server

# Откройте браузер
# Frontend: http://localhost:5173
# Backend: http://localhost:3001
```

### На удалённом сервере

**[📖 Смотрите подробную инструкцию в QUICKSTART.md](./QUICKSTART.md)**

#### Docker (Самый простой)
```bash
docker-compose up -d
```

#### PM2 + Nginx
```bash
npm install -g pm2
npm ci && npm run build
pm2 start ecosystem.config.js
# Затем настройте Nginx
```

## 📋 Документация

| Файл | Описание |
|------|---------|
| [QUICKSTART.md](./QUICKSTART.md) | ⚡ **Начните отсюда!** 3 способа развёртывания за 5-20 минут |
| [SERVER_SETUP.md](./SERVER_SETUP.md) | 🖥️ Пошаговая инструкция по развёртыванию на сервер |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | 🚀 Детальная инструкция Docker, PM2, Nginx |
| [PRODUCTION.md](./PRODUCTION.md) | 📊 Production setup, мониторинг, безопасность |
| [CI_CD.md](./CI_CD.md) | 🔄 Автоматический деплой через GitHub Actions |

## 🏗️ Архитектура

```
telegram-stars-parser/
├── src/
│   ├── App.tsx              # Главный React компонент
│   ├── components/          # React компоненты
│   └── index.css            # Tailwind стили
├── server.js                # Node.js/Express backend
├── ecosystem.config.js      # PM2 конфигурация
├── Dockerfile               # Docker образ
├── docker-compose.yml       # Docker Compose конфиг
├── nginx.conf               # Nginx reverse proxy конфиг
├── deploy.sh                # Скрипт быстрого деплоя
└── deploy-pm2.sh            # Скрипт деплоя без Docker
```

## 🛠️ Стек технологий

### Frontend
- **React 18** - UI библиотека
- **TypeScript** - Типизация
- **Vite** - Быстрая сборка
- **Tailwind CSS** - Стилизация
- **Lucide React** - Иконки

### Backend
- **Node.js 20** - Runtime
- **Express.js** - Web фреймворк
- **Telegram MTProto** - Прямое подключение к Telegram
- **Session Management** - Управление сессиями

### DevOps
- **Docker** - Контейнеризация
- **Docker Compose** - Оркестрация
- **PM2** - Управление процессами
- **Nginx** - Reverse proxy
- **Certbot** - SSL сертификаты
- **GitHub Actions** - CI/CD

## 🔐 Получение Telegram API ключей

1. Откройте https://my.telegram.org
2. Залогиньтесь со своего номера телефона
3. Перейдите в **API development tools**
4. Создайте приложение
5. Скопируйте `api_id` и `api_hash` в `.env`

```env
TELEGRAM_API_ID=123456789
TELEGRAM_API_HASH=abcdef0123456789abcdef0123456789
```

## 📊 Использование

### 1. Авторизация в Telegram

1. Откройте приложение
2. Введите номер телефона в формате `+1234567890`
3. Проверьте консоль сервера - там появится код подтверждения
4. Введите код в приложение
5. Готово! Вы авторизованы

### 2. Парсинг канала/чата

1. Введите ID или username канала (например `@channelname` или `123456789`)
2. Выберите дату начала парсинга
3. Нажмите "Начать парсинг"
4. Ждите завершения парсинга

### 3. Анализ данных

- 📊 Смотрите статистику по звёздам
- 👥 Видите топ доноров
- 📈 Анализируете тренды
- 💾 Экспортируете данные

## 💾 Управление приложением

### Docker
```bash
# Запуск
docker-compose up -d

# Логи
docker-compose logs -f

# Перезагрузка
docker-compose restart

# Остановка
docker-compose down
```

### PM2
```bash
# Логи
pm2 logs

# Мониторинг
pm2 monit

# Перезагрузка
pm2 restart all

# Статус
pm2 status
```

## 🔄 Обновление

```bash
cd /opt/telegram-stars-parser
git pull
npm run build

# Для Docker
docker-compose restart

# Для PM2
pm2 restart all
```

## ❌ Решение проблем

### "Failed to fetch"
- Проверьте что backend запущен: `pm2 status` или `docker-compose ps`
- Проверьте логи: `pm2 logs` или `docker-compose logs`

### "Cannot find package"
```bash
npm ci
npm install
```

### Нужна новая авторизация
```bash
rm -rf sessions/*
pm2 restart telegram-stars-backend
# или
docker-compose restart
```

### Высокое использование памяти
- Отредактируйте `ecosystem.config.js` и увеличьте `max_memory_restart`
- Или отредактируйте `docker-compose.yml` и добавьте `mem_limit`

## 📞 Поддержка

Если возникли проблемы:
1. Проверьте логи: `pm2 logs` или `docker-compose logs`
2. Проверьте `.env` переменные: `cat .env`
3. Создайте Issue на GitHub с описанием проблемы и логами

## 📝 Лицензия

MIT License - смотрите [LICENSE](./LICENSE) файл

## 🤝 Вклад

Приветствуются pull requests! Пожалуйста:
1. Сделайте fork репозитория
2. Создайте branch для вашей фичи
3. Сделайте commit изменений
4. Отправьте pull request

## 📚 Дополнительные ресурсы

- [Telegram Bot API Documentation](https://core.telegram.org/bots/api)
- [Telegram Client API (MTProto)](https://core.telegram.org/api)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)

## 🔗 Быстрые ссылки

- 🚀 [Быстрый старт](./QUICKSTART.md) - 3 способа развёртывания
- 🖥️ [Пошаговая инструкция](./SERVER_SETUP.md) - Docker или PM2
- 📊 [Production руководство](./PRODUCTION.md) - Мониторинг, безопасность
- 🔄 [CI/CD pipeline](./CI_CD.md) - Автоматический деплой

---

## ⚡ Горячие команды

```bash
# Локальная разработка
npm install && npm run dev

# Сборка
npm run build

# Запуск backend
npm run server

# Docker
docker-compose up -d && docker-compose logs -f

# PM2
pm2 start ecosystem.config.js && pm2 logs

# Обновление
cd /opt/telegram-stars-parser && git pull && npm run build && pm2 restart all
```

## 🎯 Планы развития

- [ ] Поддержка WebSocket для real-time обновлений
- [ ] Интеграция с различными системами хранения данных
- [ ] API для внешних сервисов
- [ ] Расширенная аналитика и прогнозирование
- [ ] Мобильное приложение (React Native)
- [ ] Telegram бот для быстрого доступа к статистике

---

**Готово к production!** Следуйте инструкциям в [QUICKSTART.md](./QUICKSTART.md) для развёртывания. 🚀

Последнее обновление: 2024 | Версия: 1.0.0
