const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const HTML_PATH = path.join(__dirname, 'public', 'index.html');
const SCORES_PATH = path.join(__dirname, 'scores.json');

function loadScores() {
  try {
    if (!fs.existsSync(SCORES_PATH)) return [];
    const data = JSON.parse(fs.readFileSync(SCORES_PATH, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveScores(list) {
  try {
    fs.writeFileSync(SCORES_PATH, JSON.stringify(list, null, 2), 'utf8');
  } catch {}
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/health') {
    return sendJson(res, 200, {
      ok: true,
      service: 'REDSOFTWAREGAME',
      uptimeSec: Math.floor(process.uptime()),
      timestamp: new Date().toISOString()
    });
  }

  if (urlPath === '/api/scores' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true, scores: loadScores() });
  }

  if (urlPath === '/api/scores' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const player = String(parsed.player || 'ADMIRALERROR').trim().slice(0, 24) || 'ADMIRALERROR';
        const game = String(parsed.game || 'GTA').trim().slice(0, 24);
        const score = Number(parsed.score) || 0;
        if (score <= 0) return sendJson(res, 400, { ok: false, error: 'Резултатът трябва да е над 0.' });

        const list = loadScores();
        list.unshift({
          id: Date.now(),
          player,
          game,
          score,
          date: new Date().toLocaleString('bg-BG')
        });
        const top = list.sort((a, b) => b.score - a.score).slice(0, 15);
        saveScores(top);
        return sendJson(res, 200, { ok: true, scores: top });
      } catch {
        return sendJson(res, 400, { ok: false, error: 'Невалидни данни.' });
      }
    });
    return;
  }

  fs.readFile(HTML_PATH, (err, html) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Error loading public/index.html');
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[REDSOFTWAREGAME] Listening on 0.0.0.0:${PORT}`);
});
