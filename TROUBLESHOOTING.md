# 🔧 Решение проблем - Troubleshooting Guide

## 🚨 Критические проблемы

### 1. "Failed to fetch" при подключении

**Проблема:** Фронтенд не может подключиться к бекенду

**Решение:**

```bash
# Шаг 1: Проверьте что backend запущен
pm2 status
# или для Docker
docker-compose ps

# Если backend не запущен, запустите его
pm2 start ecosystem.config.js
# или
docker-compose restart

# Шаг 2: Проверьте логи backend
pm2 logs telegram-stars-backend
# или для Docker
docker-compose logs telegram-stars-app

# Шаг 3: Проверьте что порт 3001 открыт
sudo netstat -tlnp | grep 3001

# Если порт не слушается, перезагрузите приложение
pm2 restart telegram-stars-backend
# или
docker-compose restart

# Шаг 4: Проверьте фаервол
sudo ufw status
# Если включен, откройте порт
sudo ufw allow 3001/tcp

# Шаг 5: Проверьте в браузере консоль (F12 → Network)
# Посмотрите URL в fetch запросе
# Должен быть /api/auth или /api/parse
```

### 2. "Cannot find package 'express'"

**Проблема:** Зависимости npm не установлены

**Решение:**

```bash
# Шаг 1: Переустановите зависимости
npm install
# или для production
npm ci

# Шаг 2: Проверьте что установились
npm ls express

# Шаг 3: Перезагрузите сервер
npm run server
# или
pm2 restart telegram-stars-backend
```

### 3. "Error: Failed to fetch" при авторизации

**Проблема:** Сервер авторизации не отвечает

**Решение:**

```bash
# Шаг 1: Проверьте переменные окружения
cat .env

# Проверьте что TELEGRAM_API_ID и TELEGRAM_API_HASH заполнены
# Если пусты, заполните их:
nano .env
# Сохраните: Ctrl+X → Y → Enter

# Шаг 2: Перезагрузите сервер
pm2 restart telegram-stars-backend
# или
docker-compose restart

# Шаг 3: Попробуйте авторизоваться снова
# Введите номер телефона в формате +1234567890
```

### 4. "ReferenceError: require is not defined"

**Проблема:** Node.js использует ES модули, но код на CommonJS

**Решение:**

```bash
# Это должно быть уже исправлено, но если вдруг не работает:

# Проверьте что package.json имеет:
grep '"type"' package.json
# Должно быть: "type": "module"

# Если нету, добавьте строку в package.json:
"type": "module",

# Перезагрузите сервер
pm2 restart all
# или
docker-compose restart
```

---

## ⚠️ Частые проблемы

### Сессия Telegram сбросилась / Нужна новая авторизация

**Симптомы:**
- "Unauthorized" при попытке парсить
- Нужно вводить код снова
- Нет доступа к данным

**Решение:**

```bash
# Шаг 1: Удалите старые сессии
rm -rf sessions/*

# Шаг 2: Перезагрузите приложение
pm2 restart telegram-stars-backend
# или
docker-compose restart

# Шаг 3: Авторизуйтесь заново
# Откройте приложение и введите номер телефона

# Шаг 4: Введите код из консоли сервера
pm2 logs | grep -i code
# или смотрите docker-compose logs
```

### Высокое использование памяти

**Симптомы:**
- Приложение падает с ошибкой Out of Memory
- Сервер зависает
- "killed" в pm2 logs

**Решение:**

```bash
# Для PM2:

# Шаг 1: Отредактируйте ecosystem.config.js
nano ecosystem.config.js

# Найдите строку: max_memory_restart: '512M'
# Измените на нужное значение:
# max_memory_restart: '1G'   # для 1GB
# max_memory_restart: '2G'   # для 2GB

# Шаг 2: Перезагрузите приложение
pm2 restart all

# Для Docker:

# Отредактируйте docker-compose.yml
nano docker-compose.yml

# Добавьте в services > telegram-stars-app:
# mem_limit: 2g

# Перезагрузите
docker-compose restart
```

### Приложение запускается, но медленно / Зависает

**Симптомы:**
- Долгое время загрузки
- Заморозки при парсинге
- "Timeout" ошибки

**Решение:**

```bash
# Шаг 1: Проверьте использование памяти и CPU
pm2 monit

# Шаг 2: Если высокое использование, добавьте ресурсы:
# - Увеличьте RAM сервера
# - Увеличьте CPU
# - Увеличьте лимит памяти приложения (см. выше)

# Шаг 3: Проверьте интернет соединение
ping -c 5 8.8.8.8

# Шаг 4: Очистите кеш браузера
# Откройте DevTools (F12) → Application → Clear storage
```

### Nginx возвращает "502 Bad Gateway"

**Проблема:** Nginx не может подключиться к backend

**Решение:**

```bash
# Шаг 1: Проверьте что backend запущен
pm2 status

# Если не запущен:
pm2 start ecosystem.config.js

# Шаг 2: Проверьте что backend слушает 3001 порт
sudo netstat -tlnp | grep 3001

# Должна быть строка:
# tcp  0  0 localhost:3001  0.0.0.0:*  LISTEN  <PID>/node

# Шаг 3: Проверьте синтаксис nginx.conf
sudo nginx -t

# Если ошибка, исправьте конфиг:
sudo nano /etc/nginx/sites-available/telegram-stars

# Шаг 4: Перезагрузите Nginx
sudo systemctl restart nginx

# Шаг 5: Смотрите Nginx логи
sudo tail -f /var/log/nginx/error.log
```

### SSL сертификат не работает / "NET::ERR_CERT_INVALID"

**Проблема:** SSL сертификат истёк или неправильно настроен

**Решение:**

```bash
# Шаг 1: Проверьте что сертификат существует
ls -la /etc/letsencrypt/live/your-domain.com/

# Должны быть файлы: fullchain.pem и privkey.pem

# Шаг 2: Проверьте дату истечения
openssl x509 -enddate -noout -in /etc/letsencrypt/live/your-domain.com/cert.pem

# Шаг 3: Если истёк, обновите сертификат
sudo certbot renew

# Шаг 4: Проверьте nginx.conf
sudo nano /etc/nginx/sites-available/telegram-stars

# Убедитесь что пути на сертификаты верные:
# ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
# ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

# Шаг 5: Проверьте синтаксис
sudo nginx -t

# Шаг 6: Перезагрузите Nginx
sudo systemctl restart nginx
```

### "Permission denied" при запуске скриптов

**Проблема:** Нет прав на исполнение файлов

**Решение:**

```bash
# Шаг 1: Сделайте скрипт исполняемым
chmod +x deploy.sh
chmod +x deploy-pm2.sh

# Шаг 2: Запустите скрипт
./deploy.sh
./deploy-pm2.sh

# Если нужны права администратора:
sudo chmod +x deploy.sh
sudo ./deploy.sh
```

### Docker не запускается / "docker: command not found"

**Проблема:** Docker не установлен или не в PATH

**Решение:**

```bash
# Шаг 1: Установите Docker
apt update && apt install -y docker.io docker-compose

# Шаг 2: Запустите Docker сервис
sudo systemctl start docker
sudo systemctl enable docker

# Шаг 3: Проверьте установку
docker --version
docker-compose --version

# Шаг 4: Добавьте пользователя в группу docker
sudo usermod -aG docker $USER
newgrp docker

# Шаг 5: Попробуйте запустить
docker-compose up -d
```

---

## 🔍 Диагностика

### 1. Проверьте все ли работает

```bash
#!/bin/bash

echo "=== System Check ==="

# Проверить Node.js
node --version || echo "❌ Node.js не установлен"

# Проверить npm
npm --version || echo "❌ npm не установлен"

# Проверить PM2
pm2 --version || echo "❌ PM2 не установлен"

# Проверить Docker
docker --version || echo "❌ Docker не установлен"

# Проверить Nginx
nginx -v || echo "❌ Nginx не установлен"

# Проверить открытые порты
echo "=== Open Ports ==="
sudo netstat -tlnp | grep -E ":(3001|5173|80|443)"

# Проверить статус PM2
echo "=== PM2 Status ==="
pm2 status

# Проверить Docker контейнеры
echo "=== Docker Status ==="
docker-compose ps 2>/dev/null || echo "Docker Compose не запущен"

# Проверить место на диске
echo "=== Disk Space ==="
df -h

# Проверить память
echo "=== Memory ==="
free -h

# Проверить CPU
echo "=== CPU ==="
nproc
```

Сохраните как `check.sh`, сделайте исполняемым и запустите:
```bash
chmod +x check.sh
./check.sh
```

### 2. Сбор логов для поддержки

```bash
# Создайте архив со всеми логами
mkdir -p logs-backup
pm2 logs > logs-backup/pm2.log 2>&1
docker-compose logs > logs-backup/docker.log 2>&1
cat .env > logs-backup/env.txt 2>/dev/null || echo "no .env" > logs-backup/env.txt
docker-compose ps > logs-backup/docker-ps.txt 2>&1
pm2 status > logs-backup/pm2-status.txt 2>&1
tail -f /var/log/nginx/error.log > logs-backup/nginx-error.log 2>&1 &

# Архивируем
tar -czf logs-backup-$(date +%Y%m%d_%H%M%S).tar.gz logs-backup/

# Отправляем разработчикам
scp logs-backup-*.tar.gz support@email.com:/backups/
```

---

## 📞 Когда ничего не помогает

### 1. Переустановите приложение

```bash
cd /opt
rm -rf telegram-stars-parser
git clone https://github.com/your-username/telegram-stars-parser.git
cd telegram-stars-parser

# Создайте .env
cat > .env << EOF
NODE_ENV=production
TELEGRAM_API_ID=123456789
TELEGRAM_API_HASH=abcdef0123456789abcdef0123456789
EOF

# Установите и запустите
npm ci && npm run build
pm2 start ecosystem.config.js
```

### 2. Полная переустановка системы

```bash
# Удалите старые приложения
pm2 delete all
pm2 save

# Остановите и удалите контейнеры
docker-compose down -v

# Очистите образы Docker
docker system prune -a

# Переустановите нужные пакеты
apt update && apt install -y nodejs npm docker.io docker-compose nginx

# Начните заново (смотрите QUICKSTART.md)
```

### 3. Откатитесь на предыдущую версию

```bash
cd /opt/telegram-stars-parser

# Посмотрите историю коммитов
git log --oneline -10

# Откатитесь на нужный коммит
git checkout <commit-hash>

# Пересоберите
npm run build

# Перезагрузите приложение
pm2 restart all
# или
docker-compose restart
```

---

## 💡 Полезные советы

### Совет 1: Мониторинг в реальном времени

```bash
# Открыть два терминала

# Терминал 1: Мониторинг PM2
pm2 monit

# Терминал 2: Логи
pm2 logs -f
```

### Совет 2: Автоматические уведомления об ошибках

```bash
# Установите pm2-logrotate
pm2 install pm2-logrotate

# Установите pm2-auto-pull
pm2 install pm2-auto-pull

# Для уведомлений в Telegram см. CI_CD.md
```

### Совет 3: Резервные копии

```bash
# Автоматическая резервная копия каждый день
(crontab -l 2>/dev/null; echo "0 2 * * * tar -czf /backups/backup-\$(date +\\%Y\\%m\\%d).tar.gz /opt/telegram-stars-parser/sessions") | crontab -
```

### Совет 4: Логротация

```bash
# Установите logrotate для PM2 логов
cat > /etc/logrotate.d/pm2 << EOF
/opt/telegram-stars-parser/logs/*.log {
  daily
  rotate 7
  compress
  delaycompress
  notifempty
  create 0644 root root
  sharedscripts
}
EOF
```

---

## 🆘 Когда нужна помощь

Если ничего не помогает:

1. **Соберите информацию:**
   - Версия OS: `lsb_release -a`
   - Версия Node.js: `node --version`
   - Версия Docker: `docker --version`
   - Ошибки в логах: `pm2 logs` или `docker-compose logs`
   - .env файл: `cat .env` (без API ключей!)

2. **Создайте Issue на GitHub:**
   - Описание проблемы
   - Шаги повторения
   - Логи ошибок
   - Версии ПО

3. **Свяжитесь с поддержкой:**
   - Email: support@example.com
   - Telegram: @support_bot
   - GitHub Issues: https://github.com/your-username/telegram-stars-parser/issues

---

**Помните:** Всегда смотрите логи в первую очередь!

```bash
pm2 logs
# или
docker-compose logs
```
