# 📌 Информация о проекте

## Что создано

Полнофункциональный сервис **Telegram Stars Parser** для анализа звёзд в Telegram каналах и чатах.

## Технический стек

### Frontend
- React 18 + TypeScript
- Vite (быстрая разработка)
- Tailwind CSS (дизайн)
- Lucide React (иконки)

### Backend
- Node.js 20 + Express.js
- Telegram MTProto (прямое подключение)
- Session Management (для сохранения авторизации)

### DevOps
- Docker & Docker Compose
- PM2 (управление процессами)
- Nginx (reverse proxy)
- SSL/TLS сертификаты (Certbot)
- GitHub Actions (CI/CD)

## Структура файлов

```
telegram-stars-parser/
│
├── 📄 Frontend
│   ├── src/App.tsx              # React приложение
│   ├── src/index.css            # Tailwind стили
│   ├── index.html               # HTML шаблон
│   └── vite.config.ts           # Vite конфиг
│
├── 🖥️ Backend
│   ├── server.js                # Express сервер
│   └── .env                     # Переменные окружения
│
├── 🐳 Deployment
│   ├── Dockerfile               # Docker образ
│   ├── docker-compose.yml       # Docker Compose
│   ├── nginx.conf               # Nginx конфиг
│   ├── ecosystem.config.js      # PM2 конфиг
│   ├── deploy.sh                # Скрипт деплоя (Docker)
│   └── deploy-pm2.sh            # Скрипт деплоя (PM2)
│
├── 📚 Документация
│   ├── README.md                # Главный файл
│   ├── QUICKSTART.md            # Быстрый старт (начните с этого!)
│   ├── SERVER_SETUP.md          # Пошаговая инструкция
│   ├── DEPLOYMENT.md            # Детальный деплой гайд
│   ├── PRODUCTION.md            # Production setup
│   ├── CI_CD.md                 # GitHub Actions
│   └── PROJECT_INFO.md          # Этот файл
│
├── ⚙️ Конфиги
│   ├── package.json             # npm зависимости
│   ├── tsconfig.json            # TypeScript конфиг
│   ├── tailwind.config.js       # Tailwind конфиг
│   ├── vite.config.ts           # Vite конфиг
│   ├── .env.example             # Пример .env
│   ├── .gitignore               # Git ignore
│   └── .dockerignore            # Docker ignore
│
└── 🤖 CI/CD
    └── .github/workflows/deploy.yml  # GitHub Actions
```

## Как начать

### 1️⃣ Локально (разработка)
```bash
npm install
npm run dev
# В другом терминале:
npm run server
```

### 2️⃣ На сервер (Docker)
```bash
# Смотрите QUICKSTART.md - раздел Docker
```

### 3️⃣ На сервер (PM2 + Nginx)
```bash
# Смотрите QUICKSTART.md - раздел PM2
```

## Основные файлы документации

| Файл | Для кого | Время | Содержит |
|------|----------|-------|----------|
| **QUICKSTART.md** | **Все** | **5-20 мин** | **3 способа быстрого старта** |
| SERVER_SETUP.md | Детальные инструкции | 30 мин | Пошаговый деплой |
| DEPLOYMENT.md | Администраторы | 1+ час | Docker, PM2, Nginx, SSL |
| PRODUCTION.md | DevOps инженеры | 1+ час | Production setup, мониторинг |
| CI_CD.md | GitHub пользователи | 20 мин | GitHub Actions для деплоя |

## Переменные окружения

```env
NODE_ENV=production                    # production или development
PORT=3001                              # Порт backend
TELEGRAM_API_ID=ВАШ_ID                 # Получить на my.telegram.org
TELEGRAM_API_HASH=ВАШ_HASH             # Получить на my.telegram.org
SESSION_SECRET=random_string           # Автогенерируется при создании
```

## Порты по умолчанию

| Приложение | Порт | Протокол | Для чего |
|------------|------|----------|----------|
| Frontend (Vite) | 5173 | HTTP | Пользовательский интерфейс |
| Backend (Express) | 3001 | HTTP | API сервер |
| Nginx (reverse proxy) | 80 | HTTP | Редирект на HTTPS |
| Nginx (SSL) | 443 | HTTPS | Защищённый доступ |

## Команды npm

```bash
# Разработка
npm run dev              # Запустить Vite dev server
npm run server           # Запустить Node.js backend
npm run build            # Собрать проект для продакшена

# Docker
docker-compose up -d     # Запустить контейнеры
docker-compose logs -f   # Смотреть логи
docker-compose restart   # Перезагрузить
docker-compose down      # Остановить

# PM2
pm2 start ecosystem.config.js  # Запустить
pm2 logs                        # Смотреть логи
pm2 restart all                 # Перезагрузить
pm2 delete all                  # Удалить
```

## Мониторинг и поддержка

### Логи
```bash
# Docker
docker-compose logs -f

# PM2
pm2 logs
pm2 logs --lines 100
```

### Статус
```bash
# Docker
docker-compose ps

# PM2
pm2 status
pm2 monit
```

### Проблемы
1. Проверьте логи
2. Проверьте переменные окружения в .env
3. Перезагрузите приложение
4. Создайте Issue на GitHub

## Безопасность

- ✅ .env файл защищен (chmod 600)
- ✅ SSL/TLS шифрование
- ✅ Firewall правила
- ✅ Регулярные обновления
- ✅ npm audit для уязвимостей
- ✅ Резервные копии сессий

## Масштабирование

### Если приложение работает медленно:
1. Увеличьте количество воркеров в ecosystem.config.js
2. Добавьте кеширование в Nginx
3. Используйте CDN для статических файлов
4. Добавьте больше памяти и CPU на сервер

## Обновление приложения

```bash
cd /opt/telegram-stars-parser
git pull
npm run build

# Для Docker
docker-compose restart

# Для PM2
pm2 restart all
```

## Резервная копия

```bash
# Сохраняем сессии (авторизационные данные)
tar -czf backup-$(date +%Y%m%d_%H%M%S).tar.gz sessions/

# Загружаем на облако или другой сервер
```

## Полезные ссылки

### Документация проекта
- [README.md](./README.md) - Главная страница
- [QUICKSTART.md](./QUICKSTART.md) - **Начните отсюда!**
- [SERVER_SETUP.md](./SERVER_SETUP.md) - Пошаговый деплой
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Детальный гайд
- [PRODUCTION.md](./PRODUCTION.md) - Production setup
- [CI_CD.md](./CI_CD.md) - GitHub Actions

### Внешние ресурсы
- [Telegram API Documentation](https://core.telegram.org/api)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Docker Documentation](https://docs.docker.com)
- [PM2 Documentation](https://pm2.keymetrics.io)

## Статус проекта

✅ **Production ready** - готово к использованию на боевых серверах
✅ **Fully documented** - полная документация включена
✅ **CI/CD configured** - GitHub Actions настроены
✅ **Scalable** - готово к масштабированию

## Версия

- **Версия:** 1.0.0
- **Дата:** 2024
- **Статус:** Stable
- **Лицензия:** MIT

## Быстрые команды для новичков

### Локально запустить
```bash
npm install && npm run dev
# В другом терминале:
npm run server
# Откройте http://localhost:5173
```

### На сервер (самый простой способ)
```bash
# Смотрите раздел Docker в QUICKSTART.md
docker-compose up -d
```

### Проверить что работает
```bash
# Для Docker
docker-compose ps

# Для PM2
pm2 status
```

### Посмотреть логи
```bash
# Для Docker
docker-compose logs -f

# Для PM2
pm2 logs
```

---

**🎯 Рекомендуемый путь для новичков:**

1. Прочитайте [README.md](./README.md)
2. Следуйте [QUICKSTART.md](./QUICKSTART.md) 
3. При проблемах смотрите [SERVER_SETUP.md](./SERVER_SETUP.md)

**Готово к production!** 🚀
