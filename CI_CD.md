# 🔄 CI/CD Pipeline - Автоматический деплой

## GitHub Actions Setup

Чтобы настроить автоматический деплой на сервер при каждом push в GitHub:

### 1. Добавьте SSH ключ

```bash
# На локальной машине, если у вас нет SSH ключа
ssh-keygen -t ed25519 -C "github-deploy" -f ~/.ssh/github_deploy

# Копируем публичный ключ на сервер
ssh-copy-id -i ~/.ssh/github_deploy.pub root@your_server_ip

# Копируем приватный ключ (осторожно!)
cat ~/.ssh/github_deploy
```

### 2. Добавьте GitHub Secrets

В GitHub репозитории перейдите в **Settings → Secrets and variables → Actions** и добавьте:

```
SERVER_IP=your_server_ip              # IP адрес сервера (например 192.168.1.100)
SERVER_USER=root                       # Пользователь на сервере
SERVER_PORT=22                         # SSH порт (по умолчанию 22)
SERVER_SSH_KEY=<содержимое приватного SSH ключа>

# Опционально для уведомлений в Telegram:
TELEGRAM_BOT_TOKEN=<ваш токен бота>
TELEGRAM_CHAT_ID=<ID чата>
```

### 3. Как получить TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID

**Получить токен бота:**
1. Откройте Telegram и найдите **@BotFather**
2. Отправьте команду `/newbot`
3. Следуйте инструкциям
4. Скопируйте полученный токен

**Получить CHAT_ID:**
1. Создайте приватный чат с ботом или группу
2. Отправьте сообщение
3. Откройте в браузере:
   ```
   https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates
   ```
4. Найдите `"chat":{"id":123456789}` - это ваш CHAT_ID

### 4. Используйте Pipeline

После добавления secrets, каждый push в `main` или `master` ветку будет:
1. ✅ Проверить код
2. ✅ Собрать приложение
3. ✅ Развернуть на сервер
4. ✅ Перезагрузить приложение
5. ✅ Отправить уведомление в Telegram

---

## Локальный деплой скрипт

Если вы не хотите использовать GitHub Actions, можете развернуть вручную:

```bash
#!/bin/bash

SERVER_IP="your_server_ip"
SERVER_USER="root"
REPO_PATH="/opt/telegram-stars-parser"

# SSH подключение и обновление
ssh ${SERVER_USER}@${SERVER_IP} << EOF
  cd ${REPO_PATH}
  git pull
  npm ci
  npm run build
  docker-compose restart
  # или для PM2:
  # pm2 restart all
  echo "✓ Деплой завершён!"
EOF
```

Сохраните как `deploy-manual.sh`, сделайте исполняемым и запускайте:
```bash
chmod +x deploy-manual.sh
./deploy-manual.sh
```

---

## Мониторинг деплоя

### Проверьте статус GitHub Actions

1. Перейдите на GitHub репозиторий
2. Откройте вкладку **Actions**
3. Смотрите логи деплоя

### Проверьте статус на сервере

```bash
# SSH на сервер
ssh root@your_server_ip

# Проверьте логи
docker-compose logs -f
# или
pm2 logs
```

---

## Откатное деплоирование

Если что-то пошло не так, можите откатиться на предыдущую версию:

```bash
# На сервере
cd /opt/telegram-stars-parser
git log --oneline -5        # Смотрим последние коммиты

git checkout <commit-hash>  # Откатываемся на нужный коммит
npm run build
docker-compose restart      # или pm2 restart all

# Чтобы вернуться на последнюю версию
git checkout main
npm run build
docker-compose restart
```

---

## Версионирование

### Автоматический релиз

```bash
# На локальной машине
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# GitHub автоматически создаст Release
```

### Semantic Versioning

- **MAJOR** (1.0.0) - Несовместимые изменения
- **MINOR** (0.1.0) - Новые функции, совместимые
- **PATCH** (0.0.1) - Исправления ошибок

---

## Production безопасность для CI/CD

1. **Никогда не коммитьте .env**
   ```bash
   echo ".env" >> .gitignore
   ```

2. **Используйте GitHub Secrets для всех чувствительных данных**
   - Не выводите secrets в логи!

3. **Ограничьте доступ SSH ключа:**
   ```bash
   chmod 400 ~/.ssh/github_deploy
   ```

4. **Регулярно ротируйте SSH ключи:**
   ```bash
   ssh-keygen -t ed25519 -C "github-deploy-$(date +%Y%m%d)"
   ```

5. **Мониторьте доступы к серверу:**
   ```bash
   # На сервере
   sudo tail -f /var/log/auth.log | grep "Accepted"
   ```

---

## Уведомления о деплое

### Telegram уведомления

Уже настроены в `.github/workflows/deploy.yml`. Получите:
- ✅ Deploy Success notification
- ❌ Deploy Failed notification

### Email уведомления

GitHub автоматически отправляет email при срыве деплоя.

### Webhook уведомления

Можете настроить любой webhook:

```bash
# В .github/workflows/deploy.yml добавьте:
- name: Webhook notification
  run: |
    curl -X POST https://your-webhook-url \
      -H 'Content-Type: application/json' \
      -d '{
        "status": "${{ job.status }}",
        "repository": "${{ github.repository }}",
        "commit": "${{ github.sha }}"
      }'
```

---

## Troubleshooting

### "SSH connection refused"
- Проверьте SERVER_IP
- Проверьте SERVER_USER
- Проверьте что SSH ключ скопирован на сервер

### "npm: command not found"
- Проверьте что Node.js установлен на сервере
- Может быть нужен полный путь: `/usr/local/bin/npm`

### "git: permission denied"
- Проверьте что пользователь имеет права на директорию
- ```bash
  sudo chown -R $(whoami):$(whoami) /opt/telegram-stars-parser
  ```

### "docker: permission denied"
- Добавьте пользователя в группу docker:
  ```bash
  sudo usermod -aG docker $(whoami)
  ```

---

## Полезные ссылки

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [SSH Keys Configuration](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
- [GitHub Secrets](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [appleboy/ssh-action](https://github.com/appleboy/ssh-action)

Готово! CI/CD pipeline настроен и готов к использованию.
