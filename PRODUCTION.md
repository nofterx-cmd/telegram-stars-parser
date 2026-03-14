# 🚀 Production Deploy Guide

## Быстрое развёртывание (30 минут)

### Вариант 1: Docker (РЕКОМЕНДУЕТСЯ)

#### На своём компьютере:
```bash
# Запуск локально для тестирования
docker-compose up -d

# Проверка статуса
docker-compose ps

# Логи
docker-compose logs -f
```

#### На сервере (Ubuntu 20.04+):
```bash
# SSH подключение
ssh root@your_server_ip

# Скачиваем и запускаем скрипт развёртывания
curl -O https://raw.githubusercontent.com/your-username/telegram-stars-parser/main/deploy.sh
chmod +x deploy.sh
sudo ./deploy.sh

# Отредактируйте .env
nano .env

# Перезагрузите приложение
docker-compose restart
```

---

### Вариант 2: PM2 + Nginx (Advanced)

#### На сервере (Ubuntu 20.04+):
```bash
# SSH подключение
ssh root@your_server_ip

# Скачиваем и запускаем скрипт развёртывания
curl -O https://raw.githubusercontent.com/your-username/telegram-stars-parser/main/deploy-pm2.sh
chmod +x deploy-pm2.sh
sudo ./deploy-pm2.sh

# Отредактируйте .env и добавьте API ключи
sudo nano /opt/telegram-stars-parser/.env

# Перезагрузите приложение
pm2 restart all
```

---

## Получение Telegram API ключей

1. **Перейдите на** https://my.telegram.org
2. **Залогиньтесь** со своего номера телефона (где-то нужна система авторизации)
3. **Выберите** "API development tools"
4. **Создайте приложение:**
   - App title: `Telegram Stars Parser`
   - Short name: `tgstars`
   - Остальные поля заполните на своё усмотрение
5. **Скопируйте:**
   - `api_id` → в .env как `TELEGRAM_API_ID`
   - `api_hash` → в .env как `TELEGRAM_API_HASH`

```bash
# Пример .env файла
NODE_ENV=production
PORT=3001
TELEGRAM_API_ID=123456789
TELEGRAM_API_HASH=abcdef0123456789abcdef0123456789
SESSION_SECRET=random-secret-key
```

---

## Доменное имя и SSL

### Если используете Docker:

```bash
# На сервере отредактируйте docker-compose.yml
# И замените ports на вашу конфигурацию
```

### Если используете PM2 + Nginx:

```bash
# Получите бесплатный SSL сертификат (замените your-domain.com)
sudo certbot certonly --nginx -d your-domain.com

# Отредактируйте /etc/nginx/sites-available/telegram-stars
# Замените все _ на your-domain.com

# Перезагрузите Nginx
sudo systemctl restart nginx

# Проверьте что всё работает
curl -I https://your-domain.com
```

---

## Мониторинг и управление

### Docker:
```bash
# Логи в реальном времени
docker-compose logs -f

# Статус контейнеров
docker-compose ps

# Перезагрузка
docker-compose restart

# Остановка
docker-compose down

# Удаление всех данных (включая сессии)
docker-compose down -v
```

### PM2:
```bash
# Логи в реальном времени
pm2 logs

# Монитор ресурсов
pm2 monit

# Статус всех приложений
pm2 status

# Перезагрузка конкретного приложения
pm2 restart telegram-stars-backend

# Перезагрузка всех приложений
pm2 reload all

# Остановка
pm2 stop all

# Удаление
pm2 delete all
```

---

## Резервное копирование

```bash
# Архивируем сессии (содержат авторизационные данные)
tar -czf backup-$(date +%Y%m%d_%H%M%S).tar.gz sessions/

# Загружаем на облако (например AWS S3, Google Drive и т.д.)
aws s3 cp backup-*.tar.gz s3://your-bucket/backups/
```

---

## Обновление приложения

```bash
# Перейдите в директорию проекта
cd /opt/telegram-stars-parser  # или где вы его установили

# Получите последние изменения
git pull

# Переустановите зависимости если нужно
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

## Проблемы и решения

### "Failed to fetch" при подключении

**Проблема:** Фронтенд не может подключиться к бекенду

**Решение:**
```bash
# Проверьте, запущен ли backend
pm2 logs telegram-stars-backend

# Или для Docker
docker-compose logs telegram-stars-app

# Проверьте в браузере консоль (F12) → Network
# И проверьте URL в fetch запросе (должен быть /api/...)
```

### "Cannot find package 'express'"

**Проблема:** Не установлены зависимости npm

**Решение:**
```bash
npm ci
npm install
```

### Сессия Telegram сбросилась

**Проблема:** Нужна переавторизация

**Решение:**
```bash
# Удалите старые сессии
rm -rf sessions/*

# Перезагрузите приложение
pm2 restart telegram-stars-backend
# или
docker-compose restart

# Приложение запросит код подтверждения в консоли
```

### Высокое использование памяти

**Проблема:** Приложение "съедает" всю память

**Решение:**
```bash
# Для PM2: отредактируйте ecosystem.config.js
# и увеличьте max_memory_restart

nano ecosystem.config.js
# Найдите строку: max_memory_restart: '512M'
# Измените на нужное значение (например '1G')

pm2 restart all

# Для Docker: отредактируйте docker-compose.yml
nano docker-compose.yml
# Добавьте в services > telegram-stars-app:
# mem_limit: 2g
```

---

## Безопасность

### Обязательно выполните:

1. **Защитите .env файл:**
   ```bash
   chmod 600 .env
   ```

2. **Обновляйте систему:**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

3. **Обновляйте зависимости npm:**
   ```bash
   npm audit
   npm audit fix
   ```

4. **Используйте файрвол:**
   ```bash
   sudo ufw allow 22/tcp   # SSH
   sudo ufw allow 80/tcp   # HTTP
   sudo ufw allow 443/tcp  # HTTPS
   sudo ufw enable
   ```

5. **Регулярно проверяйте логи:**
   ```bash
   pm2 logs | grep ERROR
   # или
   docker-compose logs | grep ERROR
   ```

---

## Масштабирование

### Если приложение работает медленно:

1. **Увеличьте количество воркеров:**
   ```bash
   # Отредактируйте ecosystem.config.js
   # Измените instances: 1 на instances: 'max'
   ```

2. **Добавьте кеширование в Nginx:**
   ```bash
   # Это уже настроено в nginx.conf
   proxy_cache_path /var/cache/nginx ...
   ```

3. **Используйте CDN для статических файлов:**
   ```bash
   # Загрузите dist/ на CDN (Cloudflare, AWS CloudFront и т.д.)
   # И обновите фронтенд ссылки
   ```

---

## Полезные команды

```bash
# Проверить открытые порты
sudo netstat -tlnp

# Проверить CPU и память
top

# Проверить место на диске
df -h

# Проверить логи системы
sudo journalctl -xe

# Проверить логи Nginx
sudo tail -f /var/log/nginx/error.log

# Перезагрузить Nginx
sudo systemctl restart nginx

# Проверить статус Nginx
sudo systemctl status nginx
```

---

## Контакты и поддержка

Если что-то не работает:
1. Проверьте логи: `pm2 logs` или `docker-compose logs`
2. Проверьте переменные окружения: `cat .env`
3. Проверьте интернет соединение и файрвол
4. Создайте Issue на GitHub с полным описанием ошибки и логами

---

## Чек-лист для production

- [ ] Получены TELEGRAM_API_ID и TELEGRAM_API_HASH
- [ ] Создан .env файл с всеми переменными
- [ ] Приложение развёрнуто (Docker или PM2)
- [ ] Получен SSL сертификат
- [ ] Настроен домен и Nginx
- [ ] Приложение доступно по HTTPS
- [ ] Фаервол настроен
- [ ] Логи монторятся
- [ ] Сделана резервная копия сессий
- [ ] Система обновлена

Готово! Приложение готово к использованию в production.
