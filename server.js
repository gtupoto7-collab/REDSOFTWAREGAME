const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const HTML_PATH = path.join(__dirname, 'public', 'index.html');
const SCORES_PATH = path.join(__dirname, 'scores.json');

const MAPS = ['DUST_MIRAGE', 'NUCLEAR_LAB', 'CYBER_YARD'];
const livePlayers = new Map();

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

function encodeWsFrame(text) {
  const payload = Buffer.from(text, 'utf8');
  const len = payload.length;
  if (len < 126) {
    return Buffer.concat([Buffer.from([0x81, len]), payload]);
  }
  if (len < 65536) {
    const header = Buffer.alloc(4);
    header[0] = 0x81;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
    return Buffer.concat([header, payload]);
  }
  const header = Buffer.alloc(10);
  header[0] = 0x81;
  header[1] = 127;
  header.writeBigUInt64BE(BigInt(len), 2);
  return Buffer.concat([header, payload]);
}

function decodeWsFrames(buf) {
  const messages = [];
  let offset = 0;
  while (offset + 2 <= buf.length) {
    const b1 = buf[offset];
    const b2 = buf[offset + 1];
    const opcode = b1 & 0x0f;
    const masked = (b2 & 0x80) !== 0;
    let payloadLen = b2 & 0x7f;
    let pos = offset + 2;

    if (payloadLen === 126) {
      if (pos + 2 > buf.length) break;
      payloadLen = buf.readUInt16BE(pos);
      pos += 2;
    } else if (payloadLen === 127) {
      if (pos + 8 > buf.length) break;
      payloadLen = Number(buf.readBigUInt64BE(pos));
      pos += 8;
    }

    const maskLen = masked ? 4 : 0;
    if (pos + maskLen + payloadLen > buf.length) break;

    let data = buf.subarray(pos + maskLen, pos + maskLen + payloadLen);
    if (masked) {
      const mask = buf.subarray(pos, pos + 4);
      const unmasked = Buffer.alloc(data.length);
      for (let i = 0; i < data.length; i++) {
        unmasked[i] = data[i] ^ mask[i % 4];
      }
      data = unmasked;
    }

    if (opcode === 0x8) {
      messages.push({ close: true });
    } else if (opcode === 0x1) {
      messages.push({ text: data.toString('utf8') });
    }
    offset = pos + maskLen + payloadLen;
  }
  return { messages, rest: buf.subarray(offset) };
}

function broadcastRoom(mapName, msgObj, excludeId = null) {
  const raw = encodeWsFrame(JSON.stringify(msgObj));
  for (const [id, client] of livePlayers.entries()) {
    if (id !== excludeId && client.map === mapName && !client.socket.destroyed) {
      try { client.socket.write(raw); } catch {}
    }
  }
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/health') {
    return sendJson(res, 200, {
      ok: true,
      service: 'REDSOFTWAREGAME',
      livePlayers: livePlayers.size,
      maps: MAPS,
      uptimeSec: Math.floor(process.uptime())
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
        const game = String(parsed.game || 'CS_10V10').trim().slice(0, 24);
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

server.on('upgrade', (req, socket) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath !== '/ws') {
    socket.destroy();
    return;
  }
  const key = req.headers['sec-websocket-key'];
  if (!key) {
    socket.destroy();
    return;
  }
  const accept = crypto
    .createHash('sha1')
    .update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
    .digest('base64');

  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\n' +
    'Connection: Upgrade\r\n' +
    `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
  );

  const clientId = 'P_' + crypto.randomBytes(3).toString('hex').toUpperCase();
  const state = {
    id: clientId,
    name: clientId,
    team: 'RED',
    map: 'DUST_MIRAGE',
    x: 160,
    y: 250,
    angle: 0,
    hp: 100,
    alive: true,
    socket
  };
  livePlayers.set(clientId, state);
  socket.write(encodeWsFrame(JSON.stringify({ type: 'welcome', id: clientId })));

  let buf = Buffer.alloc(0);
  socket.on('data', (chunk) => {
    buf = Buffer.concat([buf, chunk]);
    const parsed = decodeWsFrames(buf);
    buf = parsed.rest;
    for (const msg of parsed.messages) {
      if (msg.close) {
        socket.end();
        continue;
      }
      if (!msg.text) continue;
      try {
        const data = JSON.parse(msg.text);
        if (data.type === 'state') {
          state.name = String(data.name || state.id).slice(0, 18);
          state.team = data.team === 'BLUE' ? 'BLUE' : 'RED';
          state.map = MAPS.includes(data.map) ? data.map : 'DUST_MIRAGE';
          state.x = Number(data.x) || state.x;
          state.y = Number(data.y) || state.y;
          state.angle = Number(data.angle) || 0;
          state.hp = Number(data.hp) || 100;
          state.alive = Boolean(data.alive);

          const peers = [];
          for (const [id, p] of livePlayers.entries()) {
            if (id !== clientId && p.map === state.map) {
              peers.push({
                id,
                name: p.name,
                team: p.team,
                x: p.x,
                y: p.y,
                angle: p.angle,
                hp: p.hp,
                alive: p.alive
              });
            }
          }
          socket.write(encodeWsFrame(JSON.stringify({ type: 'peers', peers })));
        } else if (data.type === 'shot') {
          broadcastRoom(state.map, {
            type: 'shot',
            fromId: clientId,
            x1: data.x1,
            y1: data.y1,
            x2: data.x2,
            y2: data.y2,
            color: data.color || '#ff1844'
          }, clientId);
        }
      } catch {}
    }
  });

  socket.on('close', () => livePlayers.delete(clientId));
  socket.on('error', () => livePlayers.delete(clientId));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[REDSOFTWAREGAME 10v10] Listening on 0.0.0.0:${PORT}`);
});

app.get(['/alliance', '/horde', '/dev', '/game'], (req, res) => {
  res.sendFile(require('path').join(__dirname, 'public', 'index.html'));
});
