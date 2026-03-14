# 🚀 Развёртывание на удалённом сервере

## Быстрый старт (Docker Compose)

### 1. Подготовка сервера

```bash
# SSH подключение к серверу
ssh root@your_server_ip

# Обновляем систему
sudo apt update && sudo apt upgrade -y

# Устанавливаем Docker и Docker Compose
sudo apt install -y docker.io docker-compose git

# Добавляем текущего пользователя в группу docker
sudo usermod -aG docker $USER
newgrp docker

# Проверяем установку
docker --version
docker-compose --version
```

### 2. Клонируем репозиторий

```bash
cd /opt
sudo git clone https://github.com/your-username/telegram-stars-parser.git
cd telegram-stars-parser
sudo chown -R $USER:$USER .
```

### 3. Создаём .env файл

```bash
cat > .env << EOF
NODE_ENV=production
PORT=3001
TELEGRAM_API_ID=your_api_id_here
TELEGRAM_API_HASH=your_api_hash_here
SESSION_SECRET=$(openssl rand -base64 32)
EOF
```

**Где получить TELEGRAM_API_ID и TELEGRAM_API_HASH:**
1. Перейдите на https://my.telegram.org
2. Залогиньтесь на аккаунт
3. Перейдите в "API development tools"
4. Создайте приложение
5. Скопируйте API ID и API Hash в .env

### 4. Запускаем приложение

```bash
docker-compose up -d
```

### 5. Проверяем логи

```bash
docker-compose logs -f
```

---

## Продвинутое развёртывание (без Docker)

### 1. Установка зависимостей

```bash
# Node.js 20+
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# PM2 для управления процессами
sudo npm install -g pm2

# Nginx как reverse proxy
sudo apt install -y nginx

# Certbot для SSL сертификатов
sudo apt install -y certbot python3-certbot-nginx
```

### 2. Клонируем репозиторий

```bash
cd /opt
sudo git clone https://github.com/your-username/telegram-stars-parser.git
cd telegram-stars-parser
sudo chown -R ubuntu:ubuntu .
```

### 3. Устанавливаем зависимости npm

```bash
npm ci
npm run build
```

### 4. Создаём .env файл

```bash
cat > .env << EOF
NODE_ENV=production
PORT=3001
TELEGRAM_API_ID=your_api_id_here
TELEGRAM_API_HASH=your_api_hash_here
SESSION_SECRET=$(openssl rand -base64 32)
EOF
```

### 5. Запускаем приложение через PM2

```bash
# Создаём директорию для логов
mkdir -p logs

# Запускаем приложение
pm2 start ecosystem.config.js

# Сохраняем конфиг PM2
pm2 save

# Устанавливаем автозапуск при перезагрузке сервера
pm2 startup
sudo env PATH=$PATH:/usr/bin /usr/local/lib/node_modules/pm2/bin/pm2 startup systemd -u ubuntu --hp /home/ubuntu
```

### 6. Конфигурируем Nginx

```bash
# Копируем конфиг
sudo cp nginx.conf /etc/nginx/sites-available/telegram-stars

# Создаём symlink
sudo ln -s /etc/nginx/sites-available/telegram-stars /etc/nginx/sites-enabled/

# Удаляем default конфиг
sudo rm /etc/nginx/sites-enabled/default

# Проверяем синтаксис
sudo nginx -t

# Перезагружаем Nginx
sudo systemctl restart nginx
```

### 7. Получаем SSL сертификат (Let's Encrypt)

```bash
# Замените your-domain.com на ваш домен
sudo certbot certonly --nginx -d your-domain.com -d www.your-domain.com

# Обновляем nginx.conf с правильным доменом
sudo nano /etc/nginx/sites-available/telegram-stars
# Замените all occurrences (_ на your-domain.com)

# Перезагружаем Nginx
sudo systemctl restart nginx

# Устанавливаем автообновление сертификатов
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

### 8. Проверяем статус

```bash
# Статус PM2
pm2 status

# Логи приложения
pm2 logs

# Статус Nginx
sudo systemctl status nginx

# Проверяем открытые порты
sudo netstat -tlnp
```

---

## Мониторинг и поддержка

### Просмотр логов PM2

```bash
# Все логи
pm2 logs

# Логи конкретного приложения
pm2 logs telegram-stars-backend

# Последние 100 строк
pm2 logs --lines 100

# Real-time мониторинг
pm2 monit
```

### Перезапуск приложения

```bash
# Перезапуск всех приложений
pm2 restart all

# Перезапуск конкретного приложения
pm2 restart telegram-stars-backend

# Полная перезагрузка
pm2 reload all
```

### Обновление кода

```bash
cd /opt/telegram-stars-parser

# Получаем последние изменения
git pull

# Переустанавливаем зависимости если изменился package.json
npm ci

# Пересобираем фронтенд
npm run build

# Перезагружаем приложение
pm2 reload all
```

### Резервная копия сессий

```bash
# Сессии хранятся в директории sessions/
tar -czf sessions-backup-$(date +%Y%m%d_%H%M%S).tar.gz sessions/

# Загружаем на облако или другой сервер
scp sessions-backup-*.tar.gz backup@backup-server:/backups/
```

---

## Проблемы и решения

### Проблема: Приложение не запускается

```bash
# Проверяем логи
pm2 logs telegram-stars-backend

# Проверяем переменные окружения в .env
cat .env

# Проверяем наличие зависимостей
npm ls
```

### Проблема: Nginx возвращает 502 Bad Gateway

```bash
# Проверяем, запущен ли backend
pm2 status

# Проверяем, слушает ли порт 3001
sudo netstat -tlnp | grep 3001

# Проверяем логи Nginx
sudo tail -f /var/log/nginx/error.log
```

### Проблема: Высокое использование памяти

```bash
# Просмотр использования памяти
pm2 monit

# Увеличиваем лимит в ecosystem.config.js
# max_memory_restart: '1G'

# Перезагружаем приложение
pm2 reload all
```

### Проблема: Сессия Telegram сбросилась

```bash
# Удаляем старые сессии
rm -rf sessions/*

# Перезагружаем приложение
pm2 restart telegram-stars-backend

# Приложение запросит новую авторизацию
```

---

## Безопасность

### Файрвол (UFW)

```bash
# Открываем порты
sudo ufw allow 22/tcp      # SSH
sudo ufw allow 80/tcp      # HTTP
sudo ufw allow 443/tcp     # HTTPS
sudo ufw enable
```

### Переменные окружения

```bash
# Защищаем .env от несанкционированного доступа
chmod 600 .env

# Используем только переменные окружения для чувствительных данных
# Никогда не коммитим .env в git!
echo ".env" >> .gitignore
```

### Регулярные обновления

```bash
# Обновляем систему
sudo apt update && sudo apt upgrade -y

# Обновляем Node.js зависимости
npm audit fix

# Проверяем уязвимости
npm audit
```

---

## Production чек-лист

- [ ] Получен SSL сертификат Let's Encrypt
- [ ] Настроен Nginx для HTTPS редиректа
- [ ] Переменные окружения установлены в .env
- [ ] TELEGRAM_API_ID и TELEGRAM_API_HASH скопированы
- [ ] Приложение запущено через PM2
- [ ] PM2 настроен на автозапуск
- [ ] Логи монторятся
- [ ] Резервные копии сессий делаются регулярно
- [ ] Фаервол настроен правильно
- [ ] SSH ключи защищены

---

## Контакты и поддержка

Если возникли проблемы:
1. Проверьте логи: `pm2 logs`
2. Проверьте переменные окружения: `cat .env`
3. Проверьте статус Nginx: `sudo systemctl status nginx`
4. Создайте Issue на GitHub
