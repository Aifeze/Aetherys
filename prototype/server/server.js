// Aethérys — serveur de parties en ligne
// - sert les fichiers du prototype (index.html, engine.js, assets…)
// - héberge les salons : un joueur crée une partie et reçoit un code, l'autre la rejoint avec ce code
// - fait autorité : la partie vit sur le serveur, chaque coup est vérifié par le moteur (engine.js),
//   et chaque joueur ne reçoit que ce qu'il a le droit de voir (pas la main adverse ni l'ordre des pioches).
// Lancer : npm install puis npm start → http://localhost:3000

'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');
const E = require('../engine.js');

const PORT = +process.env.PORT || 3000;
const ROOT = path.resolve(__dirname, '..');
const ROOM_TTL = 15 * 60 * 1000; // salon abandonné (personne de connecté) supprimé après 15 min

// ---------------------------------------------------------------------------
// Fichiers statiques
// ---------------------------------------------------------------------------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.md': 'text/plain; charset=utf-8',
};
const server = http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400); return res.end(); }
  if (p === '/') p = '/index.html';
  const file = path.resolve(ROOT, '.' + p);
  if (!file.startsWith(ROOT + path.sep) || file.includes(path.sep + 'server' + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Introuvable'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});

// ---------------------------------------------------------------------------
// Salons
// ---------------------------------------------------------------------------
const rooms = new Map(); // code → { code, seats: [seat|null, seat|null], G, rematch: Set, empty: timestamp|null }
const newCode = () => {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (;;) { const c = Array.from({ length: 4 }, () => A[crypto.randomInt(A.length)]).join(''); if (!rooms.has(c)) return c; }
};
const cleanName = (n) => String(n || '').replace(/[<>&"'`]/g, '').trim().slice(0, 18) || 'Joueur';
const validFaction = (f) => (E.FACTIONS[f] ? f : 'T');

function send(ws, msg) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(msg)); }

function roomInfo(room) {
  return {
    t: 'room', code: room.code, status: room.G ? 'playing' : 'waiting',
    players: room.seats.map((s) => (s ? { name: s.name, faction: s.faction, connected: !!s.ws } : null)),
  };
}
function broadcastRoom(room) { room.seats.forEach((s, i) => s && send(s.ws, { ...roomInfo(room), you: i })); }

// Ce que le joueur `pi` a le droit de voir : sa main, pas celle de l'adversaire ; aucune pioche dans l'ordre.
function redact(S, pi) {
  const out = { ...S, fx: null, fxOn: false, silent: true };
  out.players = S.players.map((p, k) => ({
    ...p,
    hand: k === pi ? p.hand.map((c) => ({ ...c })) : p.hand.map(() => null),
    deck: p.deck.map(() => null),
    board: p.board.map((c) => (c ? { ...c } : null)),
    discard: p.discard.map((c) => ({ ...c })),
    pending: p.pending.map((x) => ({ l: x.l, c: { ...x.c } })),
  }));
  return out;
}

function pushState(room, reason) {
  const G = room.G, fx = G.fx || [];
  G.fx = [];
  room.seats.forEach((s, pi) => {
    if (!s) return;
    send(s.ws, {
      t: 'state', you: pi, reason, state: redact(G, pi),
      fx: fx.map((e) => ({ ...e, snap: redact(e.snap, pi) })),
      names: room.seats.map((x) => x && x.name),
    });
  });
}

function startGame(room) {
  const [a, b] = room.seats;
  const first = crypto.randomInt(2);
  const labels = [`${a.name} (${E.FACTIONS[a.faction].short})`, `${b.name} (${E.FACTIONS[b.faction].short})`];
  room.G = E.newGame(a.faction, b.faction, first, labels);
  room.G.fxOn = true; room.G.fx = [];
  room.rematch = new Set();
  broadcastRoom(room);
  pushState(room, 'start');
}

const actKey = (a) => JSON.stringify([a.type, a.idx ?? null, !!a.tension, a.clicks || []]);

function handle(ws, msg) {
  const me = ws.ctx; // { room, seat }
  switch (msg.t) {
    case 'create': {
      leave(ws);
      const room = { code: newCode(), seats: [null, null], G: null, rematch: new Set(), empty: null };
      rooms.set(room.code, room);
      room.seats[0] = { token: crypto.randomUUID(), name: cleanName(msg.name), faction: validFaction(msg.faction), ws };
      ws.ctx = { room, seat: 0 };
      send(ws, { t: 'joined', code: room.code, token: room.seats[0].token, you: 0 });
      broadcastRoom(room);
      return;
    }
    case 'join': {
      const room = rooms.get(String(msg.code || '').toUpperCase().trim());
      if (!room) return send(ws, { t: 'error', msg: 'Aucune partie avec ce code.' });
      if (room.seats[1]) return send(ws, { t: 'error', msg: 'Cette partie est déjà complète.' });
      leave(ws);
      room.seats[1] = { token: crypto.randomUUID(), name: cleanName(msg.name), faction: validFaction(msg.faction), ws };
      room.empty = null;
      ws.ctx = { room, seat: 1 };
      send(ws, { t: 'joined', code: room.code, token: room.seats[1].token, you: 1 });
      startGame(room);
      return;
    }
    case 'resume': { // retour après rechargement de la page ou coupure réseau
      const room = rooms.get(String(msg.code || '').toUpperCase());
      const seat = room ? room.seats.findIndex((s) => s && s.token === msg.token) : -1;
      if (seat < 0) return send(ws, { t: 'resumeFailed' });
      if (room.seats[seat].ws && room.seats[seat].ws !== ws) { send(room.seats[seat].ws, { t: 'error', msg: 'Partie reprise dans un autre onglet.' }); room.seats[seat].ws.ctx = null; }
      room.seats[seat].ws = ws; room.empty = null;
      ws.ctx = { room, seat };
      send(ws, { t: 'joined', code: room.code, token: msg.token, you: seat });
      broadcastRoom(room);
      if (room.G) send(ws, { t: 'state', you: seat, reason: 'resume', state: redact(room.G, seat), fx: [], names: room.seats.map((x) => x && x.name) });
      return;
    }
    case 'act': case 'end': {
      if (!me || !me.room.G) return;
      const { room, seat } = me, G = room.G;
      if (G.over || G.active !== seat) return send(ws, { t: 'error', msg: 'Ce n’est pas ton tour.' });
      if (msg.t === 'end') { E.endTurn(G); return pushState(room, 'end'); }
      const legal = E.legalActions(G, seat, false).find((a) => msg.a && actKey(a) === actKey(msg.a));
      if (!legal) { send(ws, { t: 'error', msg: 'Action refusée.' }); return send(ws, { t: 'state', you: seat, reason: 'sync', state: redact(G, seat), fx: [], names: room.seats.map((x) => x && x.name) }); }
      E.applyAction(G, seat, legal);
      return pushState(room, 'act');
    }
    case 'rematch': {
      if (!me || !me.room.G || !me.room.G.over) return;
      me.room.rematch.add(me.seat);
      if (me.room.rematch.size === 2 && me.room.seats.every((s) => s && s.ws)) startGame(me.room);
      else me.room.seats.forEach((s, i) => s && send(s.ws, { t: 'rematch', who: me.seat, you: i }));
      return;
    }
    case 'leave': leave(ws); return;
  }
}

function leave(ws) {
  const me = ws.ctx;
  if (!me) return;
  ws.ctx = null;
  const { room, seat } = me;
  room.seats[seat] = null;
  room.seats.forEach((s) => s && send(s.ws, { t: 'oppLeft' }));
  if (room.G && !room.G.over) room.G = null;
  if (!room.seats.some(Boolean)) rooms.delete(room.code);
  else broadcastRoom(room);
}

// ---------------------------------------------------------------------------
// WebSocket
// ---------------------------------------------------------------------------
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 16 * 1024 });
wss.on('connection', (ws) => {
  ws.ctx = null; ws.alive = true;
  ws.on('pong', () => { ws.alive = true; });
  ws.on('message', (raw) => {
    let msg; try { msg = JSON.parse(raw); } catch { return; }
    try { handle(ws, msg); } catch (e) { console.error(e); send(ws, { t: 'error', msg: 'Erreur du serveur.' }); }
  });
  ws.on('close', () => {
    const me = ws.ctx;
    if (!me) return;
    const s = me.room.seats[me.seat];
    if (s && s.ws === ws) s.ws = null;          // la place reste réservée : on peut revenir avec son jeton
    if (!me.room.seats.some((x) => x && x.ws)) me.room.empty = Date.now();
    broadcastRoom(me.room);
  });
});
setInterval(() => {
  wss.clients.forEach((ws) => { if (!ws.alive) return ws.terminate(); ws.alive = false; ws.ping(); });
  for (const [code, r] of rooms) if (r.empty && Date.now() - r.empty > ROOM_TTL) rooms.delete(code);
}, 30000);

server.listen(PORT, () => console.log(`Aethérys : http://localhost:${PORT}  (parties en ligne sur /ws)`));
