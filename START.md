# 🚀 TELEGRAM STARS PARSER - ПОЛНЫЙ СЕРВИС ДЛЯ УДАЛЕННОГО СЕРВЕРА

## ⚡ Быстрый старт (выбери свой путь)

### 🖥️ Локально (для разработки)
```bash
npm install
npm run dev          # Терминал 1: Frontend http://localhost:5173
npm run server       # Терминал 2: Backend http://localhost:3001
```

### 🐳 На сервер через Docker (5 минут)
```bash
ssh root@your_server_ip
cd /opt && git clone https://github.com/your-username/telegram-stars-parser.git
cd telegram-stars-parser
cat > .env << EOF
NODE_ENV=production
TELEGRAM_API_ID=123456789
TELEGRAM_API_HASH=abcdef0123456789abcdef0123456789
EOF
docker-compose up -d
# http://your_server_ip:5173
```

### 🔄 На сервер через PM2 (20 минут)
```bash
ssh root@your_server_ip
# Смотри SERVER_SETUP.md - там 10 пошаговых шагов
```

---

## 📚 ДОКУМЕНТАЦИЯ

**Прочитай в этом порядке:**

1. **[README.md](./README.md)** ← Обзор проекта (5 мин)
2. **[QUICKSTART.md](./QUICKSTART.md)** ← Выбери Docker или PM2 (5-20 мин)
3. **[PROJECT_INFO.md](./PROJECT_INFO.md)** ← Структура проекта (10 мин)

**Если что-то не работает:**
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - 95% ответов тут!

**Углубленное изучение:**
- [SERVER_SETUP.md](./SERVER_SETUP.md) - Пошаговая инструкция
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Docker, PM2, Nginx
- [PRODUCTION.md](./PRODUCTION.md) - Production setup
- [CI_CD.md](./CI_CD.md) - GitHub Actions
- [EXAMPLES.md](./EXAMPLES.md) - Примеры использования

---

## 🎯 TELEGRAM API КЛЮЧИ

Обязательно получи перед запуском!

```
1. https://my.telegram.org
2. Залогинься
3. API development tools
4. Create Application
5. Скопируй api_id и api_hash
6. Добавь в .env:
   TELEGRAM_API_ID=твой_id
   TELEGRAM_API_HASH=твой_hash
```

---

## 🔧 ОСНОВНЫЕ КОМАНДЫ

```bash
# Локально
npm install          # Установить зависимости
npm run dev          # Запустить фронтенд
npm run server       # Запустить бекенд
npm run build        # Собрать для продакшена

# Docker
docker-compose up -d         # Запустить
docker-compose logs -f       # Логи
docker-compose restart       # Перезагрузить

# PM2
pm2 start ecosystem.config.js   # Запустить
pm2 logs                        # Логи
pm2 restart all                 # Перезагрузить

# Git
git clone https://github.com/...
git pull                   # Получить обновления
```

---

## ✅ CHECKLIST

### Перед запуском локально:
- [ ] Установлены Node.js и npm (node --version)
- [ ] Клонирован репозиторий (git clone ...)
- [ ] npm install выполнен
- [ ] .env создан с API ключами

### Перед запуском на сервер:
- [ ] Получены API ключи Telegram
- [ ] Сервер с Ubuntu 20.04+ или CentOS
- [ ] SSH доступ к серверу
- [ ] Docker установлен (или будет установлен автоматически)

### После запуска:
- [ ] Frontend доступен http://localhost:5173
- [ ] Backend доступен http://localhost:3001 (или переадресован Nginx)
- [ ] Можно авторизоваться в Telegram
- [ ] Можно парсить каналы

---

## 🚨 ЕСЛИ ЧТО-ТО НЕ РАБОТАЕТ

### Проблема: "Failed to fetch"
```bash
pm2 logs           # Посмотри логи
docker-compose logs    # Или для Docker
# Найди ошибку и смотри TROUBLESHOOTING.md
```

### Проблема: "Cannot find package"
```bash
npm ci
npm install
```

### Проблема: Нужна новая авторизация
```bash
rm -rf sessions/*
pm2 restart telegram-stars-backend
docker-compose restart    # Или для Docker
```

### Проблема: Высокая память
```bash
# Смотри TROUBLESHOOTING.md → "Высокое использование памяти"
```

---

## 📊 ЧТО СОЗДАНО

### Frontend ✅
- React 18 + TypeScript
- Tailwind CSS + Lucide icons
- Авторизация в Telegram
- Парсинг каналов
- Экспорт CSV/JSON

### Backend ✅
- Node.js 20 + Express
- Telegram MTProto
- REST API
- Session Management

### DevOps ✅
- Docker + Docker Compose
- PM2 конфигурация
- Nginx с SSL
- GitHub Actions CI/CD
- Скрипты деплоя

### Документация ✅
- 10 подробных гайдов
- Примеры использования
- Решение проблем
- Инструкции по развёртыванию

---

## 🌟 КЛЮЧЕВЫЕ ОСОБЕННОСТИ

- 🔐 **Безопасно** - авторизация через MTProto
- 📊 **Аналитика** - графики и статистика
- 🔍 **Парсит любые каналы** - даже чужие
- 💾 **Экспорт** - CSV и JSON
- 🚀 **Production ready** - готово к боевым серверам
- 📱 **Мобильная версия** - работает везде
- 🌙 **Темная тема** - приятный UI
- 🆙 **Постоянно обновляется** - новые фичи

---

## 🎓 ОБУЧЕНИЕ

### Новичок?
1. Прочитай README.md
2. Следуй QUICKSTART.md
3. Смотри EXAMPLES.md

### Разработчик?
1. Клонируй репозиторий
2. `npm install && npm run dev`
3. Смотри src/App.tsx и server.js

### DevOps?
1. Смотри DEPLOYMENT.md
2. Смотри CI_CD.md
3. Используй Docker или PM2

---

## 📞 ПОДДЕРЖКА

Логи:
```bash
pm2 logs          # Для PM2
docker-compose logs   # Для Docker
```

Документация:
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Все проблемы
- [EXAMPLES.md](./EXAMPLES.md) - Примеры
- [DOCUMENTATION.md](./DOCUMENTATION.md) - Карта документов

GitHub Issues:
- https://github.com/your-username/telegram-stars-parser/issues

---

## 💡 СОВЕТЫ

### Совет 1: Смотри логи!
```bash
pm2 logs -f          # Реальное время
docker-compose logs -f   # Для Docker
```

### Совет 2: Проверь .env
```bash
cat .env
# TELEGRAM_API_ID и TELEGRAM_API_HASH должны быть заполнены
```

### Совет 3: Делай резервные копии
```bash
tar -czf backup.tar.gz sessions/
```

### Совет 4: Обновляйся
```bash
git pull && npm run build && pm2 restart all
```

---

## 🎯 РЕКОМЕНДУЕМЫЙ ПУТЬ

```
1. Прочитать README.md (5 мин)
   ↓
2. Выбрать Docker или PM2 в QUICKSTART.md (5 мин)
   ↓
3. Следовать инструкциям (5-20 мин)
   ↓
4. Получить API ключи Telegram (2 мин)
   ↓
5. Создать .env файл (1 мин)
   ↓
6. Запустить приложение (1 мин)
   ↓
7. Авторизоваться и попробовать парсить (5 мин)
   ↓
8. Готово! 🎉
```

**Всего: 25-40 минут до полностью работающего приложения!**

---

## ✨ СТАТУС

| Компонент | Статус |
|-----------|--------|
| Frontend | ✅ Готов |
| Backend | ✅ Готов |
| Docker | ✅ Готов |
| PM2 | ✅ Готов |
| Nginx | ✅ Готов |
| Документация | ✅ Полная (10 файлов) |
| Примеры | ✅ Есть |
| **Production Ready** | **✅ ДА** |

---

## 🚀 НАЧНИ СЕЙЧАС

### Вариант 1: Локально
```bash
npm install && npm run dev
# В другом терминале:
npm run server
# http://localhost:5173
```

### Вариант 2: Docker
```bash
docker-compose up -d
# http://localhost:5173
```

### Вариант 3: На сервер
```bash
# Смотри QUICKSTART.md или SERVER_SETUP.md
```

---

## 📝 ФАЙЛЫ ПРОЕКТА

```
telegram-stars-parser/
├── 📖 START.md              # Ты сейчас тут! ← читай это!
├── README.md                # Обзор проекта
├── QUICKSTART.md            # Выбери Docker или PM2
├── PROJECT_INFO.md          # Структура проекта
├── SERVER_SETUP.md          # Пошаговая инструкция
├── DEPLOYMENT.md            # Docker, PM2, Nginx
├── PRODUCTION.md            # Production setup
├── CI_CD.md                 # GitHub Actions
├── TROUBLESHOOTING.md       # Решение проблем
├── EXAMPLES.md              # Примеры
├── DOCUMENTATION.md         # Карта документов
├── COMPLETED.md             # Итоги
│
├── Dockerfile               # Docker образ
├── docker-compose.yml       # Docker Compose
├── nginx.conf               # Nginx конфиг
├── ecosystem.config.js      # PM2 конфиг
├── deploy.sh                # Скрипт деплоя
├── deploy-pm2.sh            # Скрипт деплоя PM2
│
├── src/App.tsx              # React компонент
├── server.js                # Node.js сервер
├── package.json             # npm зависимости
└── .env                     # Переменные окружения
```

---

## 🎉 ГОТОВО!

**Проект полностью завершён и готов к использованию!**

### Начни сейчас:

1. **Локально:**
   ```bash
   npm install && npm run dev
   ```

2. **На сервер:**
   - Смотри [QUICKSTART.md](./QUICKSTART.md)

3. **Помощь:**
   - Смотри [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

---

**Удачи! 🚀**

Если остались вопросы - смотри документацию или создай Issue на GitHub.

```
Спасибо за использование Telegram Stars Parser!
```
