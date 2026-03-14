# 📚 Полная документация Telegram Stars Parser

## 🗺️ Навигация по документам

### 🚀 Начните с этого

| Документ | Для | Время | Что внутри |
|----------|-----|-------|-----------|
| **[README.md](./README.md)** | Все | 5 мин | Обзор проекта, быстрый старт |
| **[QUICKSTART.md](./QUICKSTART.md)** | Новичков | **5-20 мин** | **3 способа запустить за 20 минут!** |
| **[PROJECT_INFO.md](./PROJECT_INFO.md)** | Изучающих | 10 мин | Структура, файлы, команды |

### 🖥️ Развёртывание на сервер

| Документ | Способ | Время | Сложность |
|----------|--------|-------|-----------|
| **[SERVER_SETUP.md](./SERVER_SETUP.md)** | Пошаговая инструкция | 20-30 мин | ⭐ Легко |
| **[DEPLOYMENT.md](./DEPLOYMENT.md)** | Детальный гайд | 1+ час | ⭐⭐ Средне |
| **[PRODUCTION.md](./PRODUCTION.md)** | Production setup | 1+ час | ⭐⭐⭐ Сложно |
| **[CI_CD.md](./CI_CD.md)** | GitHub Actions | 20 мин | ⭐⭐ Средне |

### 🆘 Решение проблем

| Документ | Описание |
|----------|---------|
| **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** | Решение всех возможных проблем |
| **[EXAMPLES.md](./EXAMPLES.md)** | Примеры использования и сценарии |

### 📖 Это ты (ты сейчас читаешь)

| Документ | Описание |
|----------|---------|
| **[DOCUMENTATION.md](./DOCUMENTATION.md)** | Карта документации (этот файл) |

---

## 🎯 Выбери свой путь

### 1️⃣ "Я хочу быстро запустить локально"

```
README.md → QUICKSTART.md (Docker раздел)
```

**Времени:** 5 минут

### 2️⃣ "Я хочу развернуть на своем сервере"

```
QUICKSTART.md → выбери Docker или PM2 → готово!
```

**Времени:** 5-20 минут

### 3️⃣ "Мне нужна детальная инструкция по шагам"

```
SERVER_SETUP.md → следуй каждому шагу
```

**Времени:** 20-30 минут

### 4️⃣ "Я DevOps инженер, дай мне всё!"

```
DEPLOYMENT.md → PRODUCTION.md → CI_CD.md
```

**Времени:** 1-2 часа

### 5️⃣ "Что-то не работает!"

```
TROUBLESHOOTING.md → найди свою проблему → решение
```

**Времени:** 5-30 минут (зависит от проблемы)

### 6️⃣ "Покажи примеры использования"

```
EXAMPLES.md → выбери подходящий пример
```

**Времени:** зависит от примера

---

## 📋 Краткая справка

### Основные команды

```bash
# Локальная разработка
npm install && npm run dev
npm run server

# Сборка
npm run build

# Docker
docker-compose up -d
docker-compose logs -f
docker-compose restart

# PM2
pm2 start ecosystem.config.js
pm2 logs
pm2 restart all

# Обновление
git pull && npm run build && pm2 restart all
```

### Критические ошибки

| Ошибка | Решение |
|--------|---------|
| "Failed to fetch" | Смотри TROUBLESHOOTING.md → "Failed to fetch" |
| "Cannot find package" | `npm ci` |
| "Permission denied" | `chmod +x script.sh` |
| Сессия сбросилась | `rm -rf sessions/*` + перезагрузить |
| 502 Bad Gateway | Backend не запущен: `pm2 status` |

### Порты

| Приложение | Порт | Для |
|------------|------|-----|
| Frontend | 5173 | React приложение |
| Backend | 3001 | API сервер |
| Nginx | 80/443 | Веб доступ |

### Файлы конфигурации

| Файл | Для |
|------|-----|
| `.env` | Переменные окружения (API ключи) |
| `ecosystem.config.js` | PM2 конфигурация |
| `docker-compose.yml` | Docker Compose конфигурация |
| `nginx.conf` | Nginx reverse proxy |
| `Dockerfile` | Docker образ |

---

## 🔐 Получение API ключей

1. Откройте https://my.telegram.org
2. Залогиньтесь
3. Перейдите в "API development tools"
4. Создайте приложение
5. Скопируйте API ID и API Hash
6. Добавьте в `.env`:

```env
TELEGRAM_API_ID=123456789
TELEGRAM_API_HASH=abcdef0123456789abcdef0123456789
```

---

## 📊 Выбор между Docker и PM2

### Docker ✅

**Плюсы:**
- ✅ Все зависимости в контейнере
- ✅ Не нужно устанавливать Node.js
- ✅ Легко масштабировать
- ✅ Изолированное окружение

**Минусы:**
- ❌ Нужен Docker
- ❌ Чуть медленнее чем native

**Выбери Docker если:**
- Не хочешь думать о зависимостях
- Хочешь быстро запустить
- Планируешь масштабировать

### PM2 ✅

**Плюсы:**
- ✅ Полный контроль над процессами
- ✅ Быстрее чем Docker
- ✅ Простой мониторинг
- ✅ Хорошо для одного сервера

**Минусы:**
- ❌ Нужно самому устанавливать зависимости
- ❌ Сложнее с масштабированием
- ❌ Требует Node.js на сервере

**Выбери PM2 если:**
- Чувствуешь себя уверенно с Linux
- Хочешь полный контроль
- У тебя один сервер

### TL;DR

**Для большинства: Docker**

```bash
# 1. Клонируй репозиторий
git clone https://github.com/your-username/telegram-stars-parser.git
cd telegram-stars-parser

# 2. Создай .env с API ключами

# 3. Запусти
docker-compose up -d

# Готово! http://localhost:5173
```

---

## 🚀 Путь от локального к production

### Фаза 1: Разработка (QUICKSTART.md)
```bash
npm install
npm run dev
npm run server
# http://localhost:5173
```

### Фаза 2: Тестирование (QUICKSTART.md + Docker)
```bash
docker-compose up -d
# Тестируем на сервере
# http://server_ip:5173
```

### Фаза 3: Настройка (SERVER_SETUP.md + Nginx + SSL)
```bash
# Добавляем домен
# Добавляем SSL сертификат
# Настраиваем Nginx
# https://your-domain.com
```

### Фаза 4: Production (PRODUCTION.md)
```bash
# Настраиваем мониторинг
# Добавляем резервные копии
# Включаем CI/CD (CI_CD.md)
# Готово к использованию!
```

---

## 📞 Техническая поддержка

### Поиск решения

1. **Смотри логи:**
   ```bash
   pm2 logs
   # или
   docker-compose logs
   ```

2. **Смотри TROUBLESHOOTING.md** - 95% проблем там

3. **Смотри EXAMPLES.md** - может уже есть решение

4. **Создай Issue на GitHub** с:
   - Описанием проблемы
   - Логами (без API ключей!)
   - Версией ПО

### Контакты

- **GitHub Issues:** https://github.com/your-username/telegram-stars-parser/issues
- **Email:** support@example.com
- **Telegram:** @support_bot

---

## 🗂️ Структура документации

```
telegram-stars-parser/
│
├── 📖 Документация
│   ├── README.md                 # Главная страница
│   ├── QUICKSTART.md             # Быстрый старт ⭐
│   ├── PROJECT_INFO.md           # Информация о проекте
│   ├── SERVER_SETUP.md           # Пошаговая инструкция
│   ├── DEPLOYMENT.md             # Детальный деплой
│   ├── PRODUCTION.md             # Production setup
│   ├── CI_CD.md                  # GitHub Actions
│   ├── TROUBLESHOOTING.md        # Решение проблем
│   ├── EXAMPLES.md               # Примеры использования
│   ├── DOCUMENTATION.md          # Эта карта
│   └── QUICKSTART.md             # Быстрый старт ⭐
│
├── 🐳 Развёртывание
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── nginx.conf
│   ├── ecosystem.config.js
│   ├── deploy.sh
│   └── deploy-pm2.sh
│
├── 💻 Исходный код
│   ├── src/App.tsx
│   ├── server.js
│   ├── index.html
│   ├── vite.config.ts
│   └── tailwind.config.js
│
└── ⚙️ Конфиги
    ├── package.json
    ├── tsconfig.json
    └── .env.example
```

---

## ⚡ Быстрые ссылки

### Для новичков 👶
- [README.md](./README.md) - Начни отсюда!
- [QUICKSTART.md](./QUICKSTART.md) - Запусти за 20 минут
- [PROJECT_INFO.md](./PROJECT_INFO.md) - Поймёшь структуру

### Для среднего уровня 👤
- [SERVER_SETUP.md](./SERVER_SETUP.md) - Пошаговый деплой
- [EXAMPLES.md](./EXAMPLES.md) - Примеры использования
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Решения проблем

### Для опытных 🚀
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Все варианты деплоя
- [PRODUCTION.md](./PRODUCTION.md) - Production setup
- [CI_CD.md](./CI_CD.md) - Автоматический деплой

### Экстренная помощь 🆘
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - 95% ответов тут!

---

## 🎓 Обучающие материалы

### Основы

1. **Docker:**
   - https://docs.docker.com/get-started/

2. **Node.js:**
   - https://nodejs.org/en/docs/

3. **React:**
   - https://react.dev/learn

### Продвинутое

1. **PM2:**
   - https://pm2.keymetrics.io/docs/

2. **Nginx:**
   - https://nginx.org/en/docs/

3. **Telegram API:**
   - https://core.telegram.org/api

---

## 💡 Полезные советы

### Совет 1: Всегда смотри логи
```bash
pm2 logs              # PM2
docker-compose logs   # Docker
```

### Совет 2: Используй .env для всех ключей
```bash
nano .env              # Все секреты тут
chmod 600 .env         # Защити файл
```

### Совет 3: Делай резервные копии
```bash
tar -czf backup.tar.gz sessions/  # Сессии Telegram
```

### Совет 4: Обновляй регулярно
```bash
apt update && apt upgrade -y       # Система
npm audit && npm audit fix         # npm пакеты
```

### Совет 5: Мониторь приложение
```bash
pm2 monit              # Мониторинг ресурсов
pm2 logs -f            # Логи в реальном времени
```

---

## ❓ FAQ

**Q: С чего начать новичку?**
A: Прочитай [README.md](./README.md) → [QUICKSTART.md](./QUICKSTART.md)

**Q: Как развернуть на сервер?**
A: Следуй [QUICKSTART.md](./QUICKSTART.md) или [SERVER_SETUP.md](./SERVER_SETUP.md)

**Q: Что-то не работает!**
A: Смотри [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

**Q: Нужны примеры?**
A: Смотри [EXAMPLES.md](./EXAMPLES.md)

**Q: Как настроить CI/CD?**
A: Смотри [CI_CD.md](./CI_CD.md)

**Q: Я потерялся!**
A: Ты тут! Выбери свой путь выше и следуй документам.

---

**Последний совет:** Большинство проблем решаются просмотром логов! 🔍

```bash
pm2 logs
# или
docker-compose logs
```

**Готово? Начни с [QUICKSTART.md](./QUICKSTART.md)! 🚀**
