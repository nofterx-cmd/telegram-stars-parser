# 🖥️ Полная инструкция по развёртыванию на сервер

## Выбирайте вариант 👇

### 🐳 **Docker** (Рекомендуется)
Самый простой способ. Docker обрабатывает все зависимости.

### 🔄 **PM2 + Nginx** 
Полный контроль над процессами, лучше для масштабирования.

---

## 🐳 DOCKER - Шаг за шагом

### Шаг 1: Подготовка сервера

```bash
# Подключитесь к серверу
ssh root@your_server_ip

# Обновите систему
apt update && apt upgrade -y

# Установите Docker
apt install -y docker.io docker-compose git

# Добавьте текущего пользователя в группу docker
usermod -aG docker $USER
newgrp docker

# Проверьте установку
docker --version
docker-compose --version
```

### Шаг 2: Клонируйте репозиторий

```bash
# Перейдите в /opt
cd /opt

# Клонируйте репозиторий
git clone https://github.com/your-username/telegram-stars-parser.git

# Перейдите в директорию проекта
cd telegram-stars-parser
```

### Шаг 3: Создайте .env файл

```bash
# Создайте .env файл
cat > .env << EOF
NODE_ENV=production
PORT=3001
TELEGRAM_API_ID=ВАШ_API_ID_ЗДЕСЬ
TELEGRAM_API_HASH=ВАШ_API_HASH_ЗДЕСЬ
SESSION_SECRET=$(openssl rand -base64 32)
EOF

# Установите правильные разрешения
chmod 600 .env

# Проверьте содержимое
cat .env
```

**Где получить TELEGRAM_API_ID и TELEGRAM_API_HASH:**
1. Откройте https://my.telegram.org
2. Залогиньтесь со своего номера телефона
3. Перейдите в "API development tools"
4. Создайте приложение
5. Скопируйте "api_id" и "api_hash"

### Шаг 4: Запустите приложение

```bash
# Запустите контейнеры
docker-compose up -d

# Проверьте статус
docker-compose ps

# Смотрите логи (нажмите Ctrl+C чтобы выйти)
docker-compose logs -f
```

### Шаг 5: Проверьте что всё работает

```bash
# Проверьте что контейнеры запущены
docker-compose ps

# Должны быть все контейнеры в статусе "Up"
# Если нет, смотрите логи:
docker-compose logs
```

### Готово! ✅

- **Frontend:** http://your_server_ip:5173
- **Backend:** http://your_server_ip:3001

**Откройте браузер и перейдите на `http://your_server_ip:5173`**

---

## 🔄 PM2 + NGINX - Шаг за шагом

### Шаг 1: Установка зависимостей

```bash
# Подключитесь к серверу
ssh root@your_server_ip

# Обновите систему
apt update && apt upgrade -y

# Установите Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Установите PM2 глобально
npm install -g pm2

# Установите Nginx
apt install -y nginx

# Установите Certbot (для SSL)
apt install -y certbot python3-certbot-nginx

# Установите Git
apt install -y git

# Проверьте установку
node --version    # v20.x.x
npm --version     # 10.x.x
pm2 --version     # 5.x.x
nginx -v          # nginx/x.x.x
```

### Шаг 2: Клонируйте репозиторий

```bash
# Перейдите в /opt
cd /opt

# Клонируйте репозиторий
git clone https://github.com/your-username/telegram-stars-parser.git

# Перейдите в директорию проекта
cd telegram-stars-parser
```

### Шаг 3: Создайте .env файл

```bash
# Создайте .env файл
cat > .env << 'EOF'
NODE_ENV=production
PORT=3001
TELEGRAM_API_ID=ВАШ_API_ID_ЗДЕСЬ
TELEGRAM_API_HASH=ВАШ_API_HASH_ЗДЕСЬ
SESSION_SECRET=$(openssl rand -base64 32)
EOF

# Установите правильные разрешения
chmod 600 .env
```

### Шаг 4: Установите зависимости и соберите фронтенд

```bash
# Установите зависимости npm
npm ci

# Соберите фронтенд
npm run build

# Проверьте что build завершился успешно
ls -la dist/

# Должен быть файл dist/index.html
```

### Шаг 5: Создайте директорию для логов

```bash
# Создайте директорию
mkdir -p logs

# Установите разрешения
chmod 755 logs
```

### Шаг 6: Запустите приложение через PM2

```bash
# Создайте директорию для PM2
mkdir -p ~/.pm2/logs

# Запустите приложение
pm2 start ecosystem.config.js

# Проверьте статус
pm2 status

# Смотрите логи
pm2 logs

# Сохраните конфиг PM2
pm2 save

# Настройте автозапуск при перезагрузке
pm2 startup systemd -u root --hp /root

# Выполните команду которую выдал pm2
# (она будет выглядеть примерно так:)
# sudo env PATH=$PATH:/usr/bin /usr/local/lib/node_modules/pm2/bin/pm2 startup systemd -u root --hp /root
```

### Шаг 7: Настройте Nginx

```bash
# Скопируйте конфиг Nginx
cp nginx.conf /etc/nginx/sites-available/telegram-stars

# Если у вас есть домен, замените "_" на ваш домен
# Если нет домена, оставьте как есть
nano /etc/nginx/sites-available/telegram-stars

# Создайте symlink
ln -sf /etc/nginx/sites-available/telegram-stars /etc/nginx/sites-enabled/

# Удалите default конфиг
rm -f /etc/nginx/sites-enabled/default

# Проверьте синтаксис
nginx -t

# Если "test is successful", перезагрузите Nginx
systemctl restart nginx

# Проверьте статус Nginx
systemctl status nginx
```

### Шаг 8: Получите SSL сертификат (Если у вас есть домен)

```bash
# Замените your-domain.com на ваш домен
certbot certonly --nginx -d your-domain.com -d www.your-domain.com

# Certbot попросит email и согласие на terms
# Введите свой email и согласитесь

# Проверьте что сертификат получен
ls -la /etc/letsencrypt/live/your-domain.com/

# Должны быть файлы: fullchain.pem и privkey.pem
```

### Шаг 9: Обновите Nginx конфиг с SSL

```bash
# Если вы получили сертификат, отредактируйте конфиг
nano /etc/nginx/sites-available/telegram-stars

# Найдите строки с ssl_certificate и ssl_certificate_key
# И убедитесь что пути указывают на ваш домен:
# ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
# ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

# Проверьте синтаксис
nginx -t

# Перезагрузите Nginx
systemctl restart nginx
```

### Шаг 10: Проверьте что всё работает

```bash
# Проверьте статус PM2
pm2 status

# Все приложения должны быть в статусе "online"

# Проверьте логи
pm2 logs

# Проверьте что порты открыты
sudo netstat -tlnp | grep 3001
sudo netstat -tlnp | grep 80
sudo netstat -tlnp | grep 443

# Если используете фаервол, откройте порты
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable
```

### Готово! ✅

- **Если домена нет:** http://your_server_ip (на порту 80)
- **Если есть домен:** https://your-domain.com (на порту 443 с SSL)

---

## 📊 Управление приложением

### Логи
```bash
# Docker
docker-compose logs -f

# PM2
pm2 logs
pm2 logs telegram-stars-backend
pm2 logs --lines 50
```

### Перезагрузка
```bash
# Docker
docker-compose restart
docker-compose restart telegram-stars-app

# PM2
pm2 restart all
pm2 restart telegram-stars-backend
pm2 reload all
```

### Остановка
```bash
# Docker
docker-compose stop
docker-compose down

# PM2
pm2 stop all
pm2 delete all
```

### Запуск
```bash
# Docker
docker-compose up -d

# PM2
pm2 start ecosystem.config.js
```

### Статус
```bash
# Docker
docker-compose ps

# PM2
pm2 status
pm2 monit
```

---

## 🔄 Обновление приложения

```bash
# Перейдите в директорию проекта
cd /opt/telegram-stars-parser

# Получите последние изменения
git pull

# Если изменился package.json, переустановите зависимости
npm ci

# Пересоберите фронтенд
npm run build

# Перезагрузите приложение

# Для Docker:
docker-compose restart

# Для PM2:
pm2 restart all
```

---

## ❌ Решение проблем

### Проблема: "Failed to fetch"
```bash
# Проверьте что backend запущен
docker-compose ps
# или
pm2 status

# Посмотрите логи
docker-compose logs
# или
pm2 logs

# Проверьте что порт 3001 открыт
sudo netstat -tlnp | grep 3001

# Перезагрузите приложение
docker-compose restart
# или
pm2 restart all
```

### Проблема: "Cannot find package"
```bash
npm ci
npm install
```

### Проблема: Сессия Telegram сбросилась
```bash
# Удалите старые сессии
rm -rf sessions/*

# Перезагрузите приложение
docker-compose restart
# или
pm2 restart telegram-stars-backend

# Приложение запросит код подтверждения
```

### Проблема: Высокое использование памяти
```bash
# Для PM2: отредактируйте ecosystem.config.js
nano ecosystem.config.js

# Найдите max_memory_restart: '512M'
# Измените на нужное значение (например '1G' или '2G')

# Перезагрузите приложение
pm2 restart all
```

### Проблема: "nginx: permission denied"
```bash
# Проверьте что Nginx работает
systemctl status nginx

# Перезагрузите Nginx
sudo systemctl restart nginx

# Проверьте разрешения на конфиг
ls -la /etc/nginx/sites-available/telegram-stars
```

### Проблема: SSL сертификат не работает
```bash
# Проверьте что сертификат существует
ls -la /etc/letsencrypt/live/your-domain.com/

# Проверьте Nginx конфиг
sudo nginx -t

# Посмотрите Nginx логи
sudo tail -f /var/log/nginx/error.log

# Перезагрузите Nginx
sudo systemctl restart nginx
```

---

## 🔐 Безопасность

### Обязательные действия:

1. **Защитите .env файл:**
   ```bash
   chmod 600 .env
   ```

2. **Добавьте .env в .gitignore:**
   ```bash
   echo ".env" >> .gitignore
   ```

3. **Обновляйте систему регулярно:**
   ```bash
   apt update && apt upgrade -y
   ```

4. **Проверяйте уязвимости npm:**
   ```bash
   npm audit
   npm audit fix
   ```

5. **Используйте файрвол:**
   ```bash
   sudo ufw allow 22/tcp    # SSH
   sudo ufw allow 80/tcp    # HTTP
   sudo ufw allow 443/tcp   # HTTPS
   sudo ufw enable
   ```

6. **Регулярно проверяйте логи:**
   ```bash
   pm2 logs | grep ERROR
   # или
   docker-compose logs | grep ERROR
   ```

---

## 📝 Чек-лист

### Docker:
- [ ] Сервер подготовлен
- [ ] Docker установлен
- [ ] Docker Compose установлен
- [ ] Репозиторий клонирован
- [ ] .env файл создан
- [ ] API ключи добавлены
- [ ] Приложение запущено
- [ ] Логи проверены
- [ ] Приложение доступно по IP:5173

### PM2 + Nginx:
- [ ] Сервер подготовлен
- [ ] Node.js установлен
- [ ] PM2 установлен
- [ ] Nginx установлен
- [ ] Certbot установлен
- [ ] Репозиторий клонирован
- [ ] .env файл создан
- [ ] API ключи добавлены
- [ ] Зависимости установлены
- [ ] Фронтенд собран
- [ ] Приложение запущено через PM2
- [ ] Nginx настроен
- [ ] SSL сертификат получен
- [ ] Приложение доступно по доменному имени

**Готово! Приложение готово к использованию.** 🎉

---

## 📞 Полезные команды

```bash
# Проверить открытые порты
sudo netstat -tlnp

# Проверить CPU и память
top

# Проверить место на диске
df -h

# Проверить версию Node.js
node --version

# Проверить версию npm
npm --version

# Переустановить зависимости
npm ci

# Пересобрать фронтенд
npm run build

# Проверить синтаксис Nginx
sudo nginx -t

# Просмотреть Nginx логи
sudo tail -f /var/log/nginx/error.log

# Просмотреть логи системы
sudo journalctl -xe

# Перезагрузить сервер
sudo reboot
```

Вопросы? Смотрите [DEPLOYMENT.md](./DEPLOYMENT.md) или [PRODUCTION.md](./PRODUCTION.md).
