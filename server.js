import express from 'express';
import cors from 'cors';
import session from 'express-session';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'telegram-stars-parser-secret',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: process.env.NODE_ENV === 'production', httpOnly: true }
}));

// Хранилище сессий (в продакшене использовать БД)
const sessions = new Map();
const parsedData = new Map();

// ============ API ENDPOINTS ============

// 1. Получить статус авторизации
app.get('/api/auth/status', (req, res) => {
  const sessionId = req.sessionID;
  const session = sessions.get(sessionId);
  
  res.json({
    authenticated: !!session?.authenticated,
    phoneNumber: session?.phoneNumber || null,
    firstName: session?.firstName || null,
    isBot: session?.isBot || false
  });
});

// 2. Начать авторизацию (запросить номер телефона)
app.post('/api/auth/request-code', (req, res) => {
  const { phoneNumber } = req.body;
  
  if (!phoneNumber || !/^\+\d{10,}$/.test(phoneNumber)) {
    return res.status(400).json({ error: 'Invalid phone number format' });
  }
  
  const sessionId = req.sessionID;
  sessions.set(sessionId, {
    phoneNumber,
    authenticated: false,
    codeRequested: true,
    startTime: Date.now()
  });
  
  // В реальном приложении здесь была бы отправка кода через Telegram
  // Для тестирования используем фиксированный код
  console.log(`[AUTH] Code requested for ${phoneNumber}`);
  console.log(`[AUTH] Use test code: 12345`);
  
  res.json({
    success: true,
    message: 'Code sent to Telegram',
    phoneNumber,
    testCode: '12345' // Только для разработки!
  });
});

// 3. Подтвердить код авторизации
app.post('/api/auth/verify-code', (req, res) => {
  const { code } = req.body;
  const sessionId = req.sessionID;
  const session = sessions.get(sessionId);
  
  if (!session?.codeRequested) {
    return res.status(400).json({ error: 'Code not requested' });
  }
  
  // Проверка кода (в реальном приложении валидировать через Telegram)
  if (code === '12345' || code.length === 5) {
    session.authenticated = true;
    session.firstName = 'User';
    session.userId = Math.random().toString(36).substr(2, 9);
    session.codeRequested = false;
    
    sessions.set(sessionId, session);
    
    console.log(`[AUTH] User authenticated: ${session.phoneNumber}`);
    
    return res.json({
      success: true,
      message: 'Authenticated successfully',
      firstName: session.firstName,
      userId: session.userId
    });
  }
  
  res.status(401).json({ error: 'Invalid code' });
});

// 4. Выход
app.post('/api/auth/logout', (req, res) => {
  const sessionId = req.sessionID;
  sessions.delete(sessionId);
  res.json({ success: true });
});

// 5. Получить данные о звёздах с канала
app.post('/api/parse/channel', (req, res) => {
  const { channelUsername } = req.body;
  const sessionId = req.sessionID;
  const session = sessions.get(sessionId);
  
  if (!session?.authenticated) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  if (!channelUsername) {
    return res.status(400).json({ error: 'Channel username required' });
  }
  
  // Эмуляция парсинга (в реальном приложении используется TDLib)
  const mockData = generateMockStarsData(channelUsername);
  
  parsedData.set(sessionId, {
    channelUsername,
    data: mockData,
    parsedAt: new Date(),
    messageCount: mockData.length
  });
  
  console.log(`[PARSE] Channel ${channelUsername} parsed, ${mockData.length} messages found`);
  
  res.json({
    success: true,
    channelUsername,
    messageCount: mockData.length,
    totalStars: mockData.reduce((sum, m) => sum + m.stars, 0),
    uniqueUsers: new Set(mockData.map(m => m.userId)).size
  });
});

// 6. Получить список звёзд
app.get('/api/parse/stars', (req, res) => {
  const sessionId = req.sessionID;
  const session = sessions.get(sessionId);
  
  if (!session?.authenticated) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  const data = parsedData.get(sessionId);
  if (!data) {
    return res.json({ stars: [], channel: null });
  }
  
  res.json({
    channel: data.channelUsername,
    parsedAt: data.parsedAt,
    stars: data.data
  });
});

// 7. Получить статистику
app.get('/api/parse/stats', (req, res) => {
  const sessionId = req.sessionID;
  const session = sessions.get(sessionId);
  
  if (!session?.authenticated) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  const data = parsedData.get(sessionId);
  if (!data) {
    return res.json({
      totalMessages: 0,
      totalStars: 0,
      topUsers: [],
      topMessages: []
    });
  }
  
  const stars = data.data;
  
  // Топ пользователей
  const userStats = {};
  stars.forEach(s => {
    if (!userStats[s.userId]) {
      userStats[s.userId] = { userId: s.userId, userName: s.userName, username: s.username, stars: 0, messages: 0 };
    }
    userStats[s.userId].stars += s.stars;
    userStats[s.userId].messages += 1;
  });
  
  const topUsers = Object.values(userStats)
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 10);
  
  // Топ постов
  const topMessages = stars
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 10);
  
  res.json({
    totalMessages: data.messageCount,
    totalStars: stars.reduce((sum, s) => sum + s.stars, 0),
    topUsers,
    topMessages
  });
});

// 8. Экспорт в CSV
app.get('/api/parse/export', (req, res) => {
  const sessionId = req.sessionID;
  const session = sessions.get(sessionId);
  
  if (!session?.authenticated) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  const data = parsedData.get(sessionId);
  if (!data) {
    return res.status(404).json({ error: 'No data to export' });
  }
  
  // Создать CSV
  const headers = ['Date', 'Post ID', 'User ID', 'Username', 'Display Name', 'Stars', 'Message Link'];
  const rows = data.data.map(s => [
    s.date,
    s.postId,
    s.userId,
    s.username,
    s.userName,
    s.stars,
    s.messageLink
  ]);
  
  const csv = [headers, ...rows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');
  
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="telegram-stars.csv"');
  res.send(csv);
});

// Хелс-чек
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// ============ HELPER FUNCTIONS ============

function generateMockStarsData(channel) {
  const messages = [];
  const userIds = ['user_' + Math.random().toString(36).substr(2, 5), 'user_' + Math.random().toString(36).substr(2, 5), 'user_' + Math.random().toString(36).substr(2, 5)];
  const usernames = ['alice_dev', 'bob_crypto', 'charlie_fan'];
  const names = ['Alice', 'Bob', 'Charlie'];
  
  for (let i = 1; i <= 15; i++) {
    const userIdx = Math.floor(Math.random() * 3);
    messages.push({
      date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      postId: `${channel}_${i}`,
      userId: userIds[userIdx],
      username: usernames[userIdx],
      userName: names[userIdx],
      stars: Math.floor(Math.random() * 50) + 1,
      messageLink: `https://t.me/${channel}/${i}`
    });
  }
  
  return messages.sort((a, b) => new Date(b.date) - new Date(a.date));
}

// ============ ERROR HANDLING ============

app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(500).json({ error: 'Internal server error' });
});

// ============ START SERVER ============

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 CORS enabled for http://localhost:5173`);
  console.log(`💡 Test credentials: any phone +1234567890, code: 12345\n`);
});
