#!/bin/bash

# Цвета для вывода
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

print_status() {
    echo -e "${GREEN}[✓]${NC} $1"
}

print_error() {
    echo -e "${RED}[✗]${NC} $1"
}

print_info() {
    echo -e "${YELLOW}[i]${NC} $1"
}

# Проверяем, что скрипт запущен от sudo
if [ "$EUID" -ne 0 ]; then 
    print_error "Этот скрипт должен быть запущен с sudo"
    exit 1
fi

print_info "Начинаем развёртывание приложения (PM2)..."

# Обновляем систему
print_info "Обновляем пакеты системы..."
apt update && apt upgrade -y
print_status "Система обновлена"

# Устанавливаем Node.js
if ! command -v node &> /dev/null; then
    print_info "Устанавливаем Node.js 20..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
    apt install -y nodejs
    print_status "Node.js установлен"
else
    print_status "Node.js уже установлен: $(node --version)"
fi

# Устанавливаем PM2 глобально
if ! command -v pm2 &> /dev/null; then
    print_info "Устанавливаем PM2..."
    npm install -g pm2
    print_status "PM2 установлен"
else
    print_status "PM2 уже установлен"
fi

# Устанавливаем Nginx
if ! command -v nginx &> /dev/null; then
    print_info "Устанавливаем Nginx..."
    apt install -y nginx
    systemctl start nginx
    systemctl enable nginx
    print_status "Nginx установлен"
else
    print_status "Nginx уже установлен"
fi

# Устанавливаем Certbot
if ! command -v certbot &> /dev/null; then
    print_info "Устанавливаем Certbot..."
    apt install -y certbot python3-certbot-nginx
    print_status "Certbot установлен"
else
    print_status "Certbot уже установлен"
fi

# Клонируем репозиторий
if [ ! -d "/opt/telegram-stars-parser" ]; then
    print_info "Клонируем репозиторий..."
    cd /opt
    git clone https://github.com/your-username/telegram-stars-parser.git
    print_status "Репозиторий клонирован"
else
    print_info "Обновляем репозиторий..."
    cd /opt/telegram-stars-parser
    git pull
    print_status "Репозиторий обновлён"
fi

cd /opt/telegram-stars-parser

# Создаём .env файл
if [ ! -f ".env" ]; then
    print_info "Создаём .env файл..."
    cat > .env << EOF
NODE_ENV=production
PORT=3001
TELEGRAM_API_ID=
TELEGRAM_API_HASH=
SESSION_SECRET=$(openssl rand -base64 32)
EOF
    chmod 600 .env
    print_status ".env файл создан"
    print_error "⚠️  Пожалуйста, отредактируйте .env и добавьте TELEGRAM_API_ID и TELEGRAM_API_HASH"
    print_info "nano /opt/telegram-stars-parser/.env"
    exit 1
else
    print_status ".env файл уже существует"
fi

# Устанавливаем зависимости npm
print_info "Устанавливаем зависимости npm..."
npm ci
print_status "Зависимости установлены"

# Собираем фронтенд
print_info "Собираем фронтенд..."
npm run build
print_status "Фронтенд собран"

# Создаём директорию для логов
mkdir -p logs
chmod 755 logs

# Запускаем приложение через PM2
print_info "Запускаем приложение через PM2..."
pm2 start ecosystem.config.js
pm2 save
print_status "Приложение запущено"

# Настраиваем PM2 на автозапуск
print_info "Настраиваем PM2 на автозапуск..."
pm2 startup systemd -u $(whoami) --hp /home/$(whoami)
print_status "PM2 настроен на автозапуск"

# Настраиваем Nginx
print_info "Настраиваем Nginx..."
cp nginx.conf /etc/nginx/sites-available/telegram-stars
ln -sf /etc/nginx/sites-available/telegram-stars /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl restart nginx
print_status "Nginx настроен"

# Выводим финальную информацию
echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  ✓ Приложение успешно развёрнуто!  ${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo "Статус приложения:"
pm2 status
echo ""
echo "Важно: Пожалуйста, выполните эти шаги:"
echo ""
echo "1. Отредактируйте .env файл:"
echo "   sudo nano /opt/telegram-stars-parser/.env"
echo "   Добавьте TELEGRAM_API_ID и TELEGRAM_API_HASH"
echo ""
echo "2. Перезагрузите приложение:"
echo "   pm2 restart all"
echo ""
echo "3. Получите SSL сертификат (замените your-domain.com):"
echo "   sudo certbot certonly --nginx -d your-domain.com"
echo ""
echo "4. Обновите nginx.conf с правильным доменом:"
echo "   sudo nano /etc/nginx/sites-available/telegram-stars"
echo "   Замените _ на your-domain.com"
echo "   sudo systemctl restart nginx"
echo ""
echo "Полезные команды:"
echo "  pm2 logs               # Смотреть логи"
echo "  pm2 monit              # Мониторинг"
echo "  pm2 restart all        # Перезагрузить все приложения"
echo "  sudo systemctl restart nginx  # Перезагрузить Nginx"
echo ""
