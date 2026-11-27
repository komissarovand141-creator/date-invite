// Minimal Node.js server for the invitation site. No external dependencies.
const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = Number(process.env.PORT || 3000);
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID || '1123632846';
const INDEX = path.join(__dirname, 'index.html');
const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'}); fs.createReadStream(INDEX).pipe(res); return;
  }
  if (req.method === 'POST' && req.url === '/api/answer') {
    let body=''; req.on('data', chunk => { body += chunk; if (body.length > 10000) req.destroy(); });
    req.on('end', async () => {
      try {
        if (!BOT_TOKEN || !CHAT_ID) throw new Error('Telegram not configured');
        const data = JSON.parse(body);
        if (!data.date || !data.time) { res.writeHead(400); res.end('Missing date/time'); return; }
        const msg = `💌 Новое подтверждение свидания!\n\n📅 Дата: ${data.date}\n🕒 Время: ${data.time}\n📍 Куда: ${data.plan || 'Не указано'}\n💬 Сообщение: ${data.note || 'Нет сообщения'}`;
        const tg = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:CHAT_ID,text:msg})});
        if (!tg.ok) throw new Error('Telegram API error');
        res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true}));
      } catch (e) { console.error(e.message); res.writeHead(500, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:false})); }
    }); return;
  }
  res.writeHead(404); res.end('Not found');
});
server.listen(PORT, () => console.log(`Invitation site running at http://localhost:${PORT}`));
