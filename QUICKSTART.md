# ⚡ Быстрый старт - Развёртывание на сервер

## 🚀 3 способа развёртывания

### Способ 1️⃣: Docker (САМЫЙ ПРОСТОЙ)
**Время: 5 минут | Требования: Docker, Docker Compose**

```bash
# На сервере (Ubuntu 20.04+)
ssh root@your_server_ip

# Скачиваем репозиторий
cd /opt
git clone https://github.com/your-username/telegram-stars-parser.git
cd telegram-stars-parser

# Создаём .env файл
cat > .env << EOF
NODE_ENV=production
PORT=3001
TELEGRAM_API_ID=123456789
TELEGRAM_API_HASH=abcdef0123456789abcdef0123456789
SESSION_SECRET=$(openssl rand -base64 32)
EOF

# Запускаем
docker-compose up -d

# Проверяем
docker-compose ps
docker-compose logs -f
```

✅ Готово! Приложение доступно на `http://your_server_ip:5173`

---

### Способ 2️⃣: Docker + Nginx + SSL (РЕКОМЕНДУЕТСЯ)
**Время: 15 минут | Требования: Docker, Docker Compose, домен**

```bash
# 1. Подготовка
ssh root@your_server_ip
apt update && apt install -y docker.io docker-compose git nginx certbot python3-certbot-nginx

# 2. Клонируем
cd /opt
git clone https://github.com/your-username/telegram-stars-parser.git
cd telegram-stars-parser

# 3. Создаём .env
cat > .env << 'EOF'
NODE_ENV=production
TELEGRAM_API_ID=123456789
TELEGRAM_API_HASH=abcdef0123456789abcdef0123456789
EOF

# 4. SSL сертификат (замените your-domain.com)
certbot certonly --standalone -d your-domain.com

# 5. Запускаем Docker
docker-compose up -d

# 6. Nginx конфиг (обновите домен в nginx.conf)
cp nginx.conf /etc/nginx/sites-available/telegram-stars
sed -i 's/_/your-domain.com/g' /etc/nginx/sites-available/telegram-stars
ln -sf /etc/nginx/sites-available/telegram-stars /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl restart nginx

# 7. Проверяем
docker-compose logs -f
```

✅ Готово! Приложение доступно на `https://your-domain.com`

---

### Способ 3️⃣: PM2 + Nginx (МАКСИМАЛЬНАЯ КОНТРОЛЬ)
**Время: 20 минут | Требования: Node.js 20+, Nginx, Certbot**

```bash
# 1. Установка
ssh root@your_server_ip
apt update && apt install -y nodejs npm nginx certbot python3-certbot-nginx git

# 2. Глобальные утилиты
npm install -g pm2

# 3. Клонируем
cd /opt
git clone https://github.com/your-username/telegram-stars-parser.git
cd telegram-stars-parser

# 4. Создаём .env
cat > .env << 'EOF'
NODE_ENV=production
PORT=3001
TELEGRAM_API_ID=123456789
TELEGRAM_API_HASH=abcdef0123456789abcdef0123456789
EOF

# 5. Устанавливаем зависимости
npm ci && npm run build

# 6. Запускаем через PM2
mkdir -p logs
pm2 start ecosystem.config.js
pm2 save
pm2 startup systemd -u root --hp /root

# 7. SSL сертификат
certbot certonly --nginx -d your-domain.com

# 8. Nginx конфиг
cp nginx.conf /etc/nginx/sites-available/telegram-stars
sed -i 's/_/your-domain.com/g' /etc/nginx/sites-available/telegram-stars
ln -sf /etc/nginx/sites-available/telegram-stars /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl restart nginx

# 9. Проверяем
pm2 status
pm2 logs
```

✅ Готово! Приложение доступно на `https://your-domain.com`

---

## 📋 Где получить Telegram API ключи

1. Откройте https://my.telegram.org
2. Залогиньтесь
3. Перейдите в **API development tools**
4. Создайте приложение
5. Скопируйте `api_id` и `api_hash` в .env

---

## 🔐 Важно перед production

```bash
# 1. Замените в .env свои значения
nano .env

# 2. Установите правильные разрешения
chmod 600 .env

# 3. Добавьте в .gitignore (если коммитите)
echo ".env" >> .gitignore

# 4. Обновите систему
apt update && apt upgrade -y
```

---

## 📊 Мониторинг

### Docker
```bash
docker-compose logs -f              # Логи
docker-compose ps                    # Статус
docker-compose restart               # Перезагрузка
docker-compose down                  # Остановка
```

### PM2
```bash
pm2 logs                            # Логи
pm2 status                          # Статус
pm2 monit                           # Мониторинг
pm2 restart all                     # Перезагрузка
pm2 delete all                      # Удаление
```

---

## 🔄 Обновление кода

```bash
cd /opt/telegram-stars-parser
git pull
npm run build

# Для Docker
docker-compose restart

# Для PM2
pm2 restart all
```

---

## ❌ Если не работает

### "Failed to fetch"
```bash
# Проверьте что backend запущен
docker-compose ps
# или
pm2 status

# Посмотрите логи
docker-compose logs
# или
pm2 logs
```

### "Cannot find package"
```bash
npm ci
```

### "Permission denied"
```bash
chmod 600 .env
chmod 755 sessions logs
```

### Нужна новая авторизация
```bash
rm -rf sessions/*
docker-compose restart
# или
pm2 restart telegram-stars-backend
```

---

## 📞 Быстрые команды

```bash
# Перезагрузить приложение
docker-compose restart
pm2 restart all

# Проверить логи
docker-compose logs -f telegram-stars-app
pm2 logs telegram-stars-backend

# Остановить приложение
docker-compose stop
pm2 stop all

# Запустить приложение
docker-compose up -d
pm2 start ecosystem.config.js

# Проверить занятые порты
sudo netstat -tlnp | grep :3001
sudo netstat -tlnp | grep :5173

# Проверить место на диске
df -h

# Проверить память
free -h

# Обновить код и пересобрать
cd /opt/telegram-stars-parser && git pull && npm run build
```

---

## 📚 Полная документация

- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Детальная инструкция по развёртыванию
- **[PRODUCTION.md](./PRODUCTION.md)** - Production setup и лучшие практики
- **[CI_CD.md](./CI_CD.md)** - Автоматический деплой через GitHub Actions

---

## ✅ Чек-лист

- [ ] Сервер подготовлен (Ubuntu 20.04+)
- [ ] Docker или Node.js установлены
- [ ] Репозиторий клонирован
- [ ] .env файл создан с API ключами
- [ ] Приложение запущено
- [ ] Приложение доступно по IP или домену
- [ ] SSL сертификат получен (если используется домен)
- [ ] Логи проверены
- [ ] Резервная копия сессий сделана

**Готово! Приложение готово к работе.** 🎉
