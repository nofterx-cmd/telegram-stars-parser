FROM node:20-alpine

WORKDIR /app

# Установим зависимости системы
RUN apk add --no-cache python3 make g++

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci

# Копируем исходный код
COPY . .

# Собираем фронтенд
RUN npm run build

# Открываем порты
EXPOSE 3001 5173

# Запускаем оба сервера через PM2
RUN npm install -g pm2

CMD ["pm2-runtime", "start", "ecosystem.config.js"]
