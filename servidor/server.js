// ==========================================================
// SERVIDOR DO DOGFIGHT ONLINE
// ==========================================================
// Este servidor é a "ponte" entre os jogadores. Ele não faz
// a física do jogo (isso continua no navegador de cada um),
// ele só repassa (retransmite) as mensagens de um jogador
// para todos os outros conectados. É por isso que ele é leve
// e simples: um "correio" entre as máquinas.
// ==========================================================

const WebSocket = require('ws');

const PORT = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: PORT });

// Guarda os dados de cada jogador conectado agora
// Formato: { id: { name, color, x, y, angle, alive, lives, kills, deaths, damage } }
const players = {};
let nextId = 1;

function broadcast(data, exceptWs) {
  const msg = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN && client !== exceptWs) {
      client.send(msg);
    }
  });
}

wss.on('connection', (ws) => {
  const id = nextId++;
  ws.playerId = id;
  ws.isAlive = true;

  ws.on('pong', () => { ws.isAlive = true; });

  ws.on('message', (raw) => {
    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      return; // mensagem mal formada, ignora
    }

    switch (data.type) {
      case 'join': {
        players[id] = {
          name: String(data.name || ('Piloto ' + id)).slice(0, 20),
          color: data.color || '#44aaff',
          x: data.x || 0,
          y: data.y || 0,
          angle: 0,
          alive: true,
          lives: 3,
          kills: 0,
          deaths: 0,
          damage: 0
        };
        // Manda pro jogador que acabou de entrar: quem ele é + quem já está na sala
        ws.send(JSON.stringify({ type: 'init', id, players }));
        // Avisa todo mundo que alguém novo chegou
        broadcast({ type: 'playerJoined', id, player: players[id] }, ws);
        break;
      }

      case 'state': {
        // Atualização periódica de posição/status de um jogador
        if (players[id]) {
          Object.assign(players[id], data.state);
          broadcast({ type: 'state', id, state: data.state }, ws);
        }
        break;
      }

      case 'bullet': {
        // Repassa o tiro para os outros renderizarem
        broadcast({ type: 'bullet', id, bullet: data.bullet }, ws);
        break;
      }

      case 'hit': {
        // id levou um tiro de data.shooterId
        broadcast({ type: 'hit', shooterId: data.shooterId, targetId: id, x: data.x, y: data.y }, null);
        break;
      }

      case 'death': {
        // O próprio jogador que morreu avisa o servidor (ele quem detecta a própria colisão)
        if (players[id]) {
          players[id].alive = false;
          players[id].lives = data.lives;
          players[id].deaths = data.deaths;
        }
        if (players[data.killerId]) {
          players[data.killerId].kills = data.killerKills;
        }
        broadcast({
          type: 'death',
          targetId: id,
          killerId: data.killerId,
          lives: data.lives,
          killerKills: data.killerKills
        }, null);
        break;
      }

      case 'respawn': {
        if (players[id]) {
          players[id].alive = true;
          players[id].damage = 0;
          players[id].x = data.x;
          players[id].y = data.y;
        }
        broadcast({ type: 'respawn', id, x: data.x, y: data.y }, ws);
        break;
      }

      default:
        break;
    }
  });

  ws.on('close', () => {
    delete players[id];
    broadcast({ type: 'playerLeft', id });
  });
});

// Verifica a cada 30s se as conexões ainda estão vivas (evita "fantasmas")
setInterval(() => {
  wss.clients.forEach((ws) => {
    if (ws.isAlive === false) return ws.terminate();
    ws.isAlive = false;
    ws.ping();
  });
}, 30000);

console.log('Servidor Dogfight Online rodando na porta ' + PORT);
