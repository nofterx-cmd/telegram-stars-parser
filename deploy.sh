#!/bin/bash

# Цвета для вывода
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Функция для вывода сообщений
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

print_info "Начинаем развёртывание приложения..."

# Обновляем систему
print_info "Обновляем пакеты системы..."
apt update && apt upgrade -y
print_status "Система обновлена"

# Устанавливаем Docker
if ! command -v docker &> /dev/null; then
    print_info "Устанавливаем Docker..."
    apt install -y docker.io
    systemctl start docker
    systemctl enable docker
    print_status "Docker установлен"
else
    print_status "Docker уже установлен"
fi

# Устанавливаем Docker Compose
if ! command -v docker-compose &> /dev/null; then
    print_info "Устанавливаем Docker Compose..."
    apt install -y docker-compose
    print_status "Docker Compose установлен"
else
    print_status "Docker Compose уже установлен"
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

# Создаём .env файл, если его нет
if [ ! -f ".env" ]; then
    print_info "Создаём .env файл..."
    cat > .env << EOF
NODE_ENV=production
PORT=3001
TELEGRAM_API_ID=
TELEGRAM_API_HASH=
SESSION_SECRET=$(openssl rand -base64 32)
EOF
    print_status ".env файл создан"
    print_error "⚠️  Пожалуйста, отредактируйте .env и добавьте TELEGRAM_API_ID и TELEGRAM_API_HASH"
    print_info "nano .env"
    exit 1
else
    print_status ".env файл уже существует"
fi

# Создаём директорию для логов
mkdir -p logs
chmod 755 logs

# Запускаем приложение через Docker Compose
print_info "Запускаем приложение через Docker Compose..."
docker-compose up -d
print_status "Приложение запущено"

# Ждём немного, чтобы приложение инициализировалось
print_info "Ждём инициализации приложения (30 сек)..."
sleep 30

# Проверяем статус
print_info "Проверяем статус приложения..."
if docker-compose ps | grep -q "Up"; then
    print_status "Приложение успешно запущено!"
    print_info "Frontend доступен на: http://localhost:5173"
    print_info "Backend доступен на: http://localhost:3001"
else
    print_error "Приложение не запустилось. Проверьте логи:"
    docker-compose logs
    exit 1
fi

# Выводим финальную информацию
echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  ✓ Приложение успешно развёрнуто!  ${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo "Frontend:  http://localhost:5173"
echo "Backend:   http://localhost:3001"
echo ""
echo "Команды для управления:"
echo "  docker-compose logs -f          # Смотреть логи"
echo "  docker-compose restart          # Перезагрузить"
echo "  docker-compose down             # Остановить"
echo "  docker-compose ps               # Статус"
echo ""
echo "Откройте браузер и перейдите на http://localhost:5173"
