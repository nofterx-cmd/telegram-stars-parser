# 📚 Примеры использования Telegram Stars Parser

## Пример 1: Базовое использование

### Шаг 1: Авторизация

```
1. Откройте приложение http://localhost:5173
2. Введите номер телефона: +1234567890
3. Введите код из консоли сервера (смотрите pm2 logs или docker-compose logs)
4. Готово! Вы авторизованы
```

### Шаг 2: Парсинг канала

```
1. Введите ID или @username канала
   Примеры:
   - @durov
   - @telegram
   - 123456789
   - -1001234567890

2. Выберите дату начала парсинга

3. Нажмите "Начать парсинг"

4. Ждите завершения парсинга

5. Анализируйте результаты в таблице
```

## Пример 2: Анализ популярных каналов

### Анализ канала Telegram (@telegram)

```bash
# Авторизуйтесь (шаг 1 выше)

# Парсите канал @telegram
Введите: @telegram

# Посмотрите:
- Топ посты по звёздам
- Топ доноров
- Тренды по дням
- Экспортируйте CSV
```

## Пример 3: Мониторинг своего канала

```bash
# Авторизуйтесь аккаунтом с администратором канала

# Парсите свой канал
Введите: @my_channel_name

# Смотрите:
- Какие посты самые популярные
- Кто больше всего донатит
- Как растут доходы по дням
```

## Пример 4: Анализ конкурентов

```bash
# Авторизуйтесь

# Парсите несколько конкурирующих каналов
- @competitor1
- @competitor2
- @competitor3

# Сравните:
- Количество звёзд
- Количество постов
- Среднее количество звёзд на пост
- Топ доноров
```

## Пример 5: Экспорт и обработка данных

### Экспортировать данные в CSV

```bash
# После парсинга канала нажмите "Экспортировать CSV"

# Откроется файл stars_data_YYYY-MM-DD.csv с колонками:
# - date
# - post_id
# - post_text
# - stars_count
# - donor_id
# - donor_name
# - donor_username
```

### Обработка в Excel/Google Sheets

```
1. Откройте экспортированный CSV в Excel
2. Создайте pivot таблицы
3. Сделайте графики
4. Проанализируйте тренды
```

### Обработка в Python

```python
import pandas as pd

# Читаем данные
df = pd.read_csv('stars_data.csv')

# Топ посты по звёздам
top_posts = df.groupby('post_id').agg({
    'stars_count': 'sum',
    'post_text': 'first'
}).sort_values('stars_count', ascending=False)

print(top_posts.head(10))

# Топ доноры
top_donors = df.groupby('donor_name').agg({
    'stars_count': 'sum',
    'donor_username': 'first'
}).sort_values('stars_count', ascending=False)

print(top_donors.head(10))

# Доход по дням
daily_income = df.groupby('date')['stars_count'].sum()
print(daily_income)
```

## Пример 6: Использование API

### Запрос авторизации

```bash
curl -X POST http://localhost:3001/api/auth \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "+1234567890"
  }'

# Ответ:
# {
#   "success": true,
#   "message": "Code sent to console"
# }
```

### Подтверждение кода

```bash
curl -X POST http://localhost:3001/api/auth/verify \
  -H "Content-Type: application/json" \
  -d '{
    "code": "12345"
  }'

# Ответ:
# {
#   "success": true,
#   "message": "Authenticated"
# }
```

### Парсинг канала через API

```bash
curl -X POST http://localhost:3001/api/parse \
  -H "Content-Type: application/json" \
  -d '{
    "channel": "@telegram",
    "startDate": "2024-01-01"
  }'

# Ответ:
# {
#   "success": true,
#   "data": [
#     {
#       "date": "2024-01-01",
#       "post_id": 123,
#       "post_text": "Hello world",
#       "stars_count": 100,
#       "donor_id": 456,
#       "donor_name": "John",
#       "donor_username": "john_doe"
#     }
#   ]
# }
```

## Пример 7: Развёртывание на VPS

### Вариант 1: Docker (5 минут)

```bash
# SSH на сервер
ssh root@your_server_ip

# Клонируем репозиторий
cd /opt
git clone https://github.com/your-username/telegram-stars-parser.git
cd telegram-stars-parser

# Создаём .env
cat > .env << EOF
NODE_ENV=production
TELEGRAM_API_ID=123456789
TELEGRAM_API_HASH=abcdef0123456789abcdef0123456789
EOF

# Запускаем
docker-compose up -d

# Готово!
# http://your_server_ip:5173
```

### Вариант 2: PM2 + Nginx (20 минут)

```bash
# SSH на сервер
ssh root@your_server_ip

# Устанавливаем зависимости
apt update && apt install -y nodejs npm nginx certbot python3-certbot-nginx

# Устанавливаем PM2 глобально
npm install -g pm2

# Клонируем репозиторий
cd /opt
git clone https://github.com/your-username/telegram-stars-parser.git
cd telegram-stars-parser

# Создаём .env
cat > .env << EOF
NODE_ENV=production
PORT=3001
TELEGRAM_API_ID=123456789
TELEGRAM_API_HASH=abcdef0123456789abcdef0123456789
EOF

# Устанавливаем зависимости
npm ci && npm run build

# Запускаем через PM2
pm2 start ecosystem.config.js
pm2 save

# Настраиваем Nginx
cp nginx.conf /etc/nginx/sites-available/telegram-stars
ln -sf /etc/nginx/sites-available/telegram-stars /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl restart nginx

# Получаем SSL сертификат
certbot certonly --nginx -d your-domain.com

# Готово!
# https://your-domain.com
```

## Пример 8: Мониторинг приложения

### Docker

```bash
# Смотреть логи в реальном времени
docker-compose logs -f

# Проверить статус контейнеров
docker-compose ps

# Перезагрузить приложение
docker-compose restart

# Остановить приложение
docker-compose down
```

### PM2

```bash
# Смотреть логи в реальном времени
pm2 logs

# Мониторинг ресурсов (CPU, память)
pm2 monit

# Проверить статус приложений
pm2 status

# Перезагрузить приложение
pm2 restart all

# Остановить приложение
pm2 stop all
```

## Пример 9: Обновление приложения

```bash
# Перейдите в директорию проекта
cd /opt/telegram-stars-parser

# Получите последние изменения
git pull

# Переустановите зависимости если нужно
npm ci

# Пересоберите фронтенд
npm run build

# Перезагрузите приложение
docker-compose restart
# или
pm2 restart all
```

## Пример 10: Резервная копия данных

```bash
# Архивируем сессии (содержат авторизационные данные)
tar -czf backup-$(date +%Y%m%d_%H%M%S).tar.gz sessions/

# Копируем на другой сервер
scp backup-*.tar.gz backup@backup-server:/backups/

# Или загружаем на облако
aws s3 cp backup-*.tar.gz s3://your-bucket/backups/

# Восстановление из резервной копии
tar -xzf backup-*.tar.gz
docker-compose restart
# или
pm2 restart all
```

## Реальные сценарии использования

### Сценарий 1: Аналитик контента

```
Задача: Анализировать какие посты самые популярные

Действия:
1. Парсите канал
2. Экспортируйте CSV
3. Откройте в Excel
4. Создайте pivot таблицу по post_id
5. Отсортируйте по stars_count по убыванию
6. Посмотрите top 10 постов
7. Сделайте выводы о типах контента
```

### Сценарий 2: Менеджер донаций

```
Задача: Найти и поблагодарить топ доноров

Действия:
1. Парсите канал
2. Экспортируйте CSV
3. Создайте pivot таблицу по donor_name/donor_username
4. Отсортируйте по stars_count по убыванию
5. Получите список топ доноров
6. Свяжитесь с ними и поблагодарите
```

### Сценарий 3: Владелец канала

```
Задача: Мониторить доход канала

Действия:
1. Запустите приложение на сервере
2. Парсите свой канал каждый день
3. Смотрите графики дохода
4. Анализируйте тренды
5. Адаптируйте контент для увеличения доходов
```

### Сценарий 4: Маркетолог

```
Задача: Сравнить себя с конкурентами

Действия:
1. Парсите свой канал
2. Парсите 2-3 конкурирующих канала
3. Экспортируйте все данные
4. Создайте сравнительный анализ
5. Определите где вы отстаёте
6. Разработайте стратегию улучшения
```

## Часто задаваемые вопросы

### Q: Можно ли парсить чужие каналы?
A: Да, можно. Приложение использует MTProto, поэтому может парсить любые открытые каналы и чаты.

### Q: Какие данные сохраняются?
A: Только авторизационная сессия. Все данные парсинга хранятся только в вашей браузере и экспортируются по требованию.

### Q: Как часто обновляются данные?
A: Когда вы нажимаете "Начать парсинг". Автоматического периодического парсинга нет.

### Q: Можно ли настроить автоматический парсинг?
A: Нет, но можно написать скрипт на основе API сервера.

### Q: Какой объём данных можно парсить?
A: Теоретически без ограничений, но практически зависит от памяти сервера и времени.

### Q: Это безопасно?
A: Да, все данные остаются на вашем сервере. Телеграм подключение зашифровано.

---

Нужны другие примеры? Создайте Issue на GitHub!
