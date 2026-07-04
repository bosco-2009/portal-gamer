# Portal Gamer — Dogfight Online

## O que mudou

1. **`banco.js`** — agora todos os jogadores apontam para o mesmo jogo (`dogfight-online.html`). Pra trocar usuário/senha de alguém, é só editar os campos `usuario` e `senha` de cada cadastro nesse arquivo (já deixei um exemplo: `jogador1` virou `lucas` / senha `michigan`).
2. **`dogfight-online.html`** — versão em rede do jogo. Cada jogador controla seu próprio avião com **SETAS** (mover/girar) e **ESPAÇO** (atirar), cada um na sua própria máquina.
3. **`servidor/`** — um servidor Node.js que faz a ponte entre todos os jogadores (retransmite as posições e tiros de cada um pros outros).
4. **`painel.html`** — já manda automaticamente o nome e a cor do jogador pro jogo, e tem um campo pra você colar o endereço do servidor depois de hospedá-lo.

## Passo 1 — Colocar o servidor no ar

O servidor (pasta `servidor/`) precisa ficar rodando o tempo todo em algum lugar — diferente dos arquivos do site, ele não pode ficar num hospedagem "estática" tipo GitHub Pages ou Netlify, porque ele é um programa, não uma página.

Opção mais simples e gratuita: **Render.com**

1. Crie uma conta em render.com
2. Suba a pasta `servidor/` para um repositório no GitHub
3. No Render, clique em "New Web Service", conecte o repositório
4. Configure:
   - Build command: `npm install`
   - Start command: `npm start`
5. Depois de publicado, o Render te dá uma URL tipo `https://dogfight-servidor.onrender.com`
6. **Troque `https://` por `wss://`** — o endereço final do servidor fica `wss://dogfight-servidor.onrender.com`

Alternativas parecidas: Railway.app, Glitch.com, Fly.io (todas têm planos gratuitos com limitações).

> Nota: no plano gratuito do Render, o servidor "dorme" depois de um tempo sem uso e demora uns segundos pra acordar na primeira conexão do dia — normal, não é erro.

## Passo 2 — Colocar o servidor no `painel.html`

Abra `painel.html` e troque esta linha:

```js
const ENDERECO_DO_SERVIDOR = "wss://SEU-SERVIDOR-AQUI";
```

pelo endereço que o Render te deu, por exemplo:

```js
const ENDERECO_DO_SERVIDOR = "wss://dogfight-servidor.onrender.com";
```

## Passo 3 — Colocar o site no ar

Agora sim, os arquivos `login.html`, `painel.html`, `banco.js`, `estilo.css` e `dogfight-online.html` podem ir para uma hospedagem estática e gratuita:

- **GitHub Pages** (github.com/seu-usuario/repositorio → Settings → Pages)
- **Netlify** (arraste a pasta direto no site deles)
- **Vercel**

Qualquer uma te dá um link público tipo `seusite.netlify.app` que qualquer jogador acessa do computador dele.

## Passo 4 — Testar

1. Cada jogador acessa o link do site e faz login com seu usuário/senha
2. Cai automaticamente no painel, que já carrega o jogo com nome/cor prontos
3. Todo mundo que estiver com o jogo aberto ao mesmo tempo aparece na mesma "sala" de batalha
4. Use **SETAS** para mover e **ESPAÇO** para atirar

## Testando localmente antes de hospedar (opcional)

Se você tiver Node.js instalado, dá pra testar tudo na sua própria rede antes de publicar:

```bash
cd servidor
npm install
npm start
```

Isso sobe o servidor em `ws://localhost:8080`. No `painel.html`, use `ENDERECO_DO_SERVIDOR = "ws://localhost:8080"` (sem o "s" de seguro, já que é local). Abra o site em duas abas ou dois navegadores diferentes pra simular dois jogadores.

## Limitações importantes (pra você saber o que esperar)

- **Sem validação anti-trapaça**: cada jogador informa sua própria posição e seus próprios acertos. Ótimo pra jogar com amigos, mas alguém "malicioso" mexendo no código do navegador poderia trapacear. Não é um problema de segurança sério pra um jogo casual, mas vale saber.
- **Sem persistência**: o placar zera quando o servidor reinicia ou todos desconectam.
- **Senhas em texto puro**: como conversamos, o `banco.js` roda no navegador, então as senhas não são realmente secretas. Tudo bem pra uso entre amigos.
