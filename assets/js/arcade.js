/* =====================================================================
   THE ARCADE — personal projects as cartridges you can play.
   Used by data/index.html and software/index.html, in <div data-arcade data-default="…">.
   Load after site.js (it uses window.SiteKit).

   To edit a project, change its entry in CARTRIDGES below. Every text is { en, pt }.
   "demo" names one of the DEMOS further down, which draws the interactive screen.
   ===================================================================== */
(() => {
  'use strict';
  const kit = window.SiteKit;
  const root = document.querySelector('[data-arcade]');
  if (!kit || !root) return;
  const L = kit.pick;
  const IMG = new URL('../img/avalon/', document.currentScript.src).href;

  /* ------------------------------------------------------------------ content */
  const CARTRIDGES = [
    {
      id: 'avalon', icon: 'monitor', name: 'Avalon OS',
      sub: { en: 'Home-server OS · flagship', pt: 'SO para servidor · principal' },
      tag: { en: 'Flagship · private repository · v2.8', pt: 'Projeto principal · repositório privado · v2.8' },
      desc: {
        en: 'My home server, dressed up as a games console: a web OS that runs the machine, its apps and its people from one screen, with a mouse, touch, the keyboard or a game controller. Click through the tour.',
        pt: 'O meu servidor caseiro, vestido de consola de jogos: um sistema operativo web que gere a máquina, as apps e as pessoas a partir de um só ecrã, com rato, toque, teclado ou comando. Explora a visita guiada.',
      },
      points: {
        en: [
          '<b>Avalon Core</b> (Node.js 24, Fastify, SQLite) drives Docker, disks and their SMART health, OS updates, services, logs and the network.',
          '<b>App Store</b> of 557 self-hosted apps from five stores; personal installs run in a locked-down sandbox behind an auth gate.',
          '<b>Licenses, not accounts:</b> ID cards with QR activation and three ranks, checked by the server on every request.',
          '<b>Eleven built-in apps:</b> Desk, Search, Research, Treasury (AI receipt scanning), Hearth (real Wi-Fi plugs), Forge, Terminal with an "army" of AI agents, Crucible…',
          '<b>Private by design:</b> Tailscale-only access, root-only personal spaces, CSP and CSRF checks, scrypt, an audit log and nightly backups.',
        ],
        pt: [
          '<b>Avalon Core</b> (Node.js 24, Fastify, SQLite) gere o Docker, os discos e a sua saúde SMART, atualizações do sistema, serviços, logs e a rede.',
          '<b>App Store</b> com 557 apps self-hosted de cinco lojas; as instalações pessoais correm numa sandbox fechada, atrás de um portão de autenticação.',
          '<b>Licenças em vez de contas:</b> cartões de identificação com ativação por QR e três níveis, verificados pelo servidor em cada pedido.',
          '<b>Onze apps incluídas:</b> Desk, Search, Research, Treasury (leitura de talões com IA), Hearth (tomadas Wi-Fi reais), Forge, um Terminal com um "exército" de agentes de IA, Crucible…',
          '<b>Privado por desenho:</b> acesso só por Tailscale, espaços pessoais só de root, CSP e CSRF, scrypt, registo de auditoria e cópias noturnas.',
        ],
      },
      patches: {
        en: ['v2.8 · Research, audited and made easy to use', 'v2.6 · Crucible keeps every set, imports Liftoff, gets an exercise library', 'v2.3 · Hearth talks to Wi-Fi plugs', 'v2.0 · Gemini enters Avalon'],
        pt: ['v2.8 · Research auditado e mais fácil de usar', 'v2.6 · Crucible guarda todas as séries, importa do Liftoff e ganha uma biblioteca de exercícios', 'v2.3 · Hearth fala com tomadas Wi-Fi', 'v2.0 · O Gemini entra no Avalon'],
      },
      gear: 'Node.js · Fastify · SQLite · Docker · Python · Tailscale · HTML/CSS/JS',
      links: [{ href: '#contact', label: { en: 'Private repo: ask me for a walkthrough', pt: 'Repositório privado: pede-me uma demonstração' }, main: true, local: true }],
      demo: 'tour',
    },
    {
      id: 'ipixel', icon: 'led', name: 'iPixel Advance',
      sub: { en: 'LED strip studio', pt: 'Estúdio para tiras LED' },
      tag: { en: 'Open source · Python · Windows app', pt: 'Open source · Python · app para Windows' },
      desc: {
        en: 'The desktop app the iPixel Color LED strip never had: design pixel art, build GIF animations, convert photos and send scrolling text to a 64×16 strip over Bluetooth LE, from a retro handheld-console interface. Try the strip above: type, or switch to Draw.',
        pt: 'A app de computador que a tira LED iPixel Color nunca teve: desenha pixel art, cria animações GIF, converte fotos e envia texto a deslizar para uma tira de 64×16 por Bluetooth LE, com uma interface de consola portátil retro. Experimenta a tira acima: escreve, ou muda para Desenhar.',
      },
      points: {
        en: [
          'A single Python script: it talks to the strip over Bluetooth LE and serves its editor at localhost. No account, no cloud, no phone.',
          'Photo and GIF converter with a live round-LED preview, zoom and pan, image adjustments, colour palettes and dithering.',
          'Frame-by-frame animation editor, scrolling text with 8 modes, and a local library of designs.',
          'Also ships as a bundled Windows .exe.',
        ],
        pt: [
          'Um só script Python: fala com a tira por Bluetooth LE e serve o editor em localhost. Sem conta, sem cloud, sem telemóvel.',
          'Conversor de fotos e GIFs com pré-visualização em LEDs redondos, zoom, ajustes de imagem, paletas de cores e dithering.',
          'Editor de animação frame a frame, texto a deslizar com 8 modos e uma biblioteca local de designs.',
          'Também disponível como .exe para Windows.',
        ],
      },
      gear: 'Python · Bluetooth LE · HTML/JS',
      links: [
        { href: 'https://github.com/AlexPaisDev/ipixel', label: { en: 'View code', pt: 'Ver código' }, main: true },
        { href: 'https://github.com/AlexPaisDev/ipixel/releases/latest', label: { en: 'Download', pt: 'Descarregar' } },
      ],
      demo: 'led',
    },
    {
      id: 'storm', icon: 'storm', name: 'Clawd Storm Guard',
      sub: { en: 'Live Lisbon weather alert', pt: 'Alerta meteorológico de Lisboa' },
      tag: { en: 'Open source · Python · live open data', pt: 'Open source · Python · dados abertos ao vivo' },
      desc: {
        en: 'A pixel-art weather institute for the desktop: it polls IPMA’s open data and Portuguese news feeds, and sounds the alarm to unplug your devices when a storm hits Lisbon. The screen above reads IPMA live, right now, from your browser.',
        pt: 'Um instituto meteorológico em pixel art para o ambiente de trabalho: consulta os dados abertos do IPMA e feeds de notícias portugueses, e dá o alarme para desligares os aparelhos quando uma tempestade chega a Lisboa. O ecrã acima lê o IPMA ao vivo, agora mesmo, a partir do teu browser.',
      },
      points: {
        en: [
          'Live IPMA weather warnings and measured wind gusts for Lisbon, with the alarm at 70 km/h.',
          'A news board fed by Google News and Observador RSS, with optional two-sentence AI summaries (DeepSeek).',
          'Standard library only: one Python file, nothing to install.',
        ],
        pt: [
          'Avisos meteorológicos do IPMA e rajadas de vento medidas em Lisboa, com alarme aos 70 km/h.',
          'Um quadro de notícias com RSS do Google News e do Observador, com resumos opcionais de duas frases por IA (DeepSeek).',
          'Só biblioteca standard: um ficheiro Python, nada para instalar.',
        ],
      },
      gear: 'Python · IPMA open data · RSS · DeepSeek',
      links: [{ href: 'https://github.com/AlexPaisDev/clawd-storm-guard', label: { en: 'View code', pt: 'Ver código' }, main: true }],
      demo: 'storm',
    },
    {
      id: 'buddy', icon: 'shield', name: 'Claude Usage Buddy',
      sub: { en: 'AI usage widget', pt: 'Widget de utilização de IA' },
      tag: { en: 'Open source · Electron · Node.js', pt: 'Open source · Electron · Node.js' },
      desc: {
        en: 'An always-on-top Windows widget that shows my Claude 5-hour and weekly usage limits, with an animated pixel guardian, his sidekick Clawd and an iron guard that turns up as the limits get closer. Drag the sliders and watch the guardian react.',
        pt: 'Um widget para Windows, sempre visível, que mostra os meus limites de utilização do Claude (5 horas e semanal), com um guardião animado em pixel art, o seu ajudante Clawd e um guarda de ferro que aparece à medida que os limites se aproximam. Arrasta os controlos e vê o guardião reagir.',
      },
      points: {
        en: [
          'Reads the rate-limit data Claude Code hands to its status line: the documented route, no scraping.',
          'Optional live polling, off by default; the login token never leaves the machine except to Anthropic.',
          'Remembers its position, starts with Windows, and explains in its footer why bars are empty.',
        ],
        pt: [
          'Lê os dados de rate limit que o Claude Code passa à sua status line: o caminho documentado, sem scraping.',
          'Consulta ao vivo opcional e desligada por defeito; o token de login nunca sai do computador, exceto para a Anthropic.',
          'Lembra-se da posição, arranca com o Windows e explica no rodapé porque é que as barras estão vazias.',
        ],
      },
      gear: 'Electron · Node.js · Canvas',
      links: [{ href: 'https://github.com/AlexPaisDev/claude-usage-buddy', label: { en: 'View code', pt: 'Ver código' }, main: true }],
      demo: 'buddy',
    },
    {
      id: 'bot', icon: 'bot', name: { en: 'AI agent for Discord', pt: 'Agente de IA para Discord' },
      sub: { en: 'Tool-calling chat bot', pt: 'Bot com ferramentas' },
      tag: { en: 'Open source · Python · Docker', pt: 'Open source · Python · Docker' },
      desc: {
        en: 'A Discord bot powered by the DeepSeek API. It streams its replies, keeps a memory per channel and calls tools (web search, page reading, GIF lookup) through function calling. Above: a replay of a typical exchange.',
        pt: 'Um bot de Discord com a API da DeepSeek. Responde em streaming, guarda memória por canal e usa ferramentas (pesquisa web, leitura de páginas, GIFs) através de function calling. Acima: a repetição de uma conversa típica.',
      },
      points: {
        en: ['Slash and prefix commands from one definition; replies in chosen channels or when mentioned.', 'Fully async (discord.py 2 + AsyncOpenAI client), so the event loop never blocks.', 'Dockerfile and Compose for 24/7 hosting.'],
        pt: ['Comandos slash e de prefixo a partir de uma só definição; responde em canais escolhidos ou quando mencionado.', 'Totalmente assíncrono (discord.py 2 + cliente AsyncOpenAI), sem bloquear o event loop.', 'Dockerfile e Compose para funcionar 24/7.'],
      },
      gear: 'Python · discord.py · DeepSeek API · Docker',
      links: [{ href: 'https://github.com/AlexPaisDev/deepseek-discord-bot', label: { en: 'View code', pt: 'Ver código' }, main: true }],
      demo: 'chat',
    },
  ];

  const UI = {
    pick: { en: 'Cartridges', pt: 'Cartuchos' },
    hint: { en: '↑ ↓ to switch', pt: '↑ ↓ para mudar' },
    patches: { en: 'Latest patches', pt: 'Últimas atualizações' },
    gear: { en: 'Equipped', pt: 'Equipado' },
  };

  /* ------------------------------------------------------------------ demos
     Each demo gets the screen element and returns a cleanup function. */
  const DEMOS = {};

  /* Avalon OS: a tour of real screenshots (demo data only) */
  const TOUR = [
    ['home-server', 'Server', { en: 'The home screen: glass boxes with the machine’s pulse; the one you’re on opens wide.', pt: 'O ecrã inicial: caixas de vidro com o pulso da máquina; a que escolhes abre em grande.' }],
    ['home-apps', 'Apps', { en: 'Menus become galaxies and apps are planets. Open apps keep running in the background.', pt: 'Os menus são galáxias e as apps são planetas. As apps abertas continuam a correr em segundo plano.' }],
    ['desk', 'Desk', { en: 'Start page: launchpad, daily routine, focus timer, calendar, tech feed and a network sentinel.', pt: 'Página inicial: atalhos, rotina diária, temporizador de foco, calendário, feed de tecnologia e vigia da rede.' }],
    ['search', 'Search', { en: 'One box, many engines (SearXNG plus open APIs), merged and ranked by how many of them agree.', pt: 'Uma caixa, muitos motores (SearXNG e APIs abertas), juntos e ordenados por quantos concordam.' }],
    ['research', 'Research', { en: 'A detective’s desk: search, sources, a board, entities, findings, a timeline and reports per investigation.', pt: 'Uma secretária de detetive: pesquisa, fontes, quadro, entidades, conclusões, cronologia e relatórios por investigação.' }],
    ['treasury', 'Treasury', { en: 'Money in plain words (“12.50 coffee yesterday”), budgets, an AI accountant and receipt scanning.', pt: 'Dinheiro em linguagem simples (“12.50 café ontem”), orçamentos, um contabilista de IA e leitura de talões.' }],
    ['hearth', 'Hearth', { en: 'Switches real Wi-Fi plugs through a Python bridge: live watts, kWh history and one-tap switches.', pt: 'Liga e desliga tomadas Wi-Fi reais através de uma ponte em Python: watts ao vivo, histórico de kWh e interruptores.' }],
    ['forge', 'Forge', { en: 'Build your pixel soldier: gear with stats and rarity, classes, seasons and cosmetics from JSON packs.', pt: 'Cria o teu soldado em pixel: equipamento com atributos e raridade, classes, temporadas e cosméticos em JSON.' }],
    ['terminal-army', 'Terminal', { en: 'Real tmux shells in the browser; each Claude Code or Antigravity session appears as a soldier with its context, tokens and limits.', pt: 'Shells tmux reais no browser; cada sessão de Claude Code ou Antigravity aparece como um soldado, com contexto, tokens e limites.' }],
    ['store', 'App Store', { en: '557 apps from five CasaOS-format stores, merged; risky installs need an admin to accept each risk.', pt: '557 apps de cinco lojas no formato CasaOS, juntas; instalações arriscadas exigem que um admin aceite cada risco.' }],
    ['crucible', 'Crucible', { en: 'Fitness data turned into an energy forecast, a player card and muscle recovery (sample athlete shown).', pt: 'Dados de fitness transformados numa previsão de energia, num cartão de jogador e na recuperação muscular (atleta de exemplo).' }],
    ['phone-home', { en: 'On a phone', pt: 'No telemóvel' }, { en: 'A layout of its own for phones: a dock under your thumb and sheets that slide up from the bottom.', pt: 'Um layout próprio para telemóveis: uma doca junto ao polegar e painéis que deslizam de baixo.' }],
  ];
  DEMOS.tour = screen => {
    let i = 0;
    screen.innerHTML = `
      <figure class="tour">
        <div class="tour-shot"><img alt="" decoding="async"></div>
        <figcaption><b></b> <span></span></figcaption>
      </figure>
      <div class="tour-nav">
        <button type="button" class="pbtn pbtn-sm" data-step="-1" aria-label="Previous">◀</button>
        <div class="tour-chips" role="group" aria-label="Avalon OS apps">${TOUR.map(([, name], n) => `<button type="button" data-go="${n}">${L(name)}</button>`).join('')}</div>
        <button type="button" class="pbtn pbtn-sm" data-step="1" aria-label="Next">▶</button>
      </div>`;
    const img = screen.querySelector('img'), cap = screen.querySelector('figcaption');
    function go(n) {
      i = (n + TOUR.length) % TOUR.length;
      const [file, name, text] = TOUR[i];
      img.src = IMG + file + '.jpg';
      img.alt = `Avalon OS: ${L(name)}`;
      img.classList.toggle('tall', file.startsWith('phone'));
      cap.querySelector('b').textContent = L(name);
      cap.querySelector('span').textContent = L(text);
      screen.querySelectorAll('[data-go]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.go === i)));
      new Image().src = IMG + TOUR[(i + 1) % TOUR.length][0] + '.jpg';   // preload the next stop
    }
    screen.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.go) go(+b.dataset.go); else if (b.dataset.step) go(i + +b.dataset.step);
    });
    screen.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { go(i + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(i - 1); e.preventDefault(); }
    });
    go(0);
    return () => {};
  };

  /* iPixel Advance: a 64x16 LED strip you can type on or draw on */
  DEMOS.led = screen => {
    const COLS = 64, ROWS = 16, CELL = 10;
    const COLORS = ['#ff5a5a', '#ffd23f', '#5ee08a', '#4cc9f0', '#b388ff', '#ffffff'];
    const T = {
      text: { en: 'Text', pt: 'Texto' }, draw: { en: 'Draw', pt: 'Desenhar' }, clear: { en: 'Clear', pt: 'Limpar' },
      erase: { en: 'Eraser', pt: 'Borracha' }, msg: { en: 'HELLO FROM LISBON', pt: 'OLÁ DE LISBOA' },
      aria: { en: 'A 64 by 16 LED strip', pt: 'Uma tira LED de 64 por 16' },
    };
    screen.innerHTML = `
      <div class="led-wrap"><canvas class="led-strip" width="${COLS * CELL}" height="${ROWS * CELL}" aria-label="${L(T.aria)}"></canvas></div>
      <div class="ctl-row">
        <div class="seg-btns" role="group"><button type="button" data-mode="text" aria-pressed="true">${L(T.text)}</button><button type="button" data-mode="draw" aria-pressed="false">${L(T.draw)}</button></div>
        <input class="ctl-input" data-for="text" maxlength="40" value="${L(T.msg)}" aria-label="${L(T.text)}">
        <div class="swatches" role="group">${COLORS.map((c, n) => `<button type="button" style="--sw:${c}" data-color="${c}" aria-pressed="${n === 1}" aria-label="${c}"></button>`).join('')}<button type="button" class="sw-erase" data-color="" data-for="draw" aria-pressed="false" aria-label="${L(T.erase)}" hidden></button></div>
        <button type="button" class="pbtn pbtn-sm" data-clear data-for="draw" hidden>${L(T.clear)}</button>
      </div>`;
    const cv = screen.querySelector('canvas'), c = cv.getContext('2d');
    const input = screen.querySelector('input');
    let mode = 'text', color = COLORS[1], offset = -8, columns = [], raf = 0, last = 0, visible = true;
    const pixels = new Array(COLS * ROWS).fill('');

    function rasterize(text) {          // text -> array of 16-bit columns
      const tmp = document.createElement('canvas'), t = tmp.getContext('2d');
      t.font = "700 15px 'Pixelify Sans', monospace";
      tmp.width = Math.ceil(t.measureText(text).width) + 2; tmp.height = ROWS;
      t.font = "700 15px 'Pixelify Sans', monospace"; t.fillStyle = '#fff'; t.textBaseline = 'alphabetic';
      t.fillText(text, 0, 13);
      const d = t.getImageData(0, 0, tmp.width, ROWS).data;
      columns = Array.from({ length: tmp.width }, (_, x) => Array.from({ length: ROWS }, (_, y) => d[(y * tmp.width + x) * 4 + 3] > 110));
    }
    function paint(get) {
      c.fillStyle = '#0a0b12'; c.fillRect(0, 0, cv.width, cv.height);
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
        const on = get(x, y);
        c.fillStyle = on || '#1c1d2a';
        c.beginPath(); c.arc(x * CELL + CELL / 2, y * CELL + CELL / 2, CELL * .36, 0, 7); c.fill();
        if (on) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x * CELL + 3, y * CELL + 3, 2, 2); }
      }
    }
    function frame(time) {
      raf = requestAnimationFrame(frame);
      if (!visible || time - last < 45) return;
      last = time;
      if (mode === 'text') {
        if (!kit.reduced) { offset++; if (offset > columns.length) offset = -COLS; } else offset = 0;
        paint((x, y) => { const col = columns[x + offset]; return col && col[y] ? color : ''; });
      } else paint((x, y) => pixels[y * COLS + x]);
    }
    function setMode(m) {
      mode = m;
      screen.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
      screen.querySelectorAll('[data-for]').forEach(el => { el.hidden = el.dataset.for !== m; });
    }
    function cellAt(e) {
      const r = cv.getBoundingClientRect();
      return [Math.floor((e.clientX - r.left) / r.width * COLS), Math.floor((e.clientY - r.top) / r.height * ROWS)];
    }
    let drawing = false;
    cv.addEventListener('pointerdown', e => { if (mode !== 'draw') setMode('draw'); drawing = true; cv.setPointerCapture(e.pointerId); dot(e); });
    cv.addEventListener('pointermove', e => { if (drawing) dot(e); });
    cv.addEventListener('pointerup', () => { drawing = false; });
    function dot(e) { const [x, y] = cellAt(e); if (x >= 0 && x < COLS && y >= 0 && y < ROWS) pixels[y * COLS + x] = color; }
    screen.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.mode) setMode(b.dataset.mode);
      if ('color' in b.dataset) { color = b.dataset.color; screen.querySelectorAll('[data-color]').forEach(s => s.setAttribute('aria-pressed', String(s === b))); }
      if ('clear' in b.dataset) pixels.fill('');
    });
    input.addEventListener('input', () => { rasterize(input.value.toUpperCase() || ' '); offset = -8; });
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    io.observe(cv);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { rasterize(input.value); raf = requestAnimationFrame(frame); });
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  };

  /* Clawd Storm Guard: Lisbon's live IPMA warnings and today's forecast */
  DEMOS.storm = screen => {
    const T = {
      loading: { en: 'Asking IPMA about Lisbon…', pt: 'A perguntar ao IPMA sobre Lisboa…' },
      clear: { en: 'All clear in Lisbon: no weather warnings right now.', pt: 'Tudo calmo em Lisboa: sem avisos meteorológicos neste momento.' },
      warn: { en: '{lvl} warning in Lisbon: {what}.', pt: 'Aviso {lvl} em Lisboa: {what}.' },
      today: { en: 'Today: {min}–{max} °C · rain {rain}% · wind {dir}, {wind}', pt: 'Hoje: {min}–{max} °C · chuva {rain}% · vento {dir}, {wind}' },
      source: { en: 'Live from IPMA open data, read by your browser just now.', pt: 'Ao vivo, dos dados abertos do IPMA, lidos agora pelo teu browser.' },
      fail: { en: 'Couldn’t reach IPMA right now. Try the simulation instead.', pt: 'Não foi possível contactar o IPMA. Experimenta a simulação.' },
      sim: { en: 'Simulate a storm', pt: 'Simular uma tempestade' },
      live: { en: 'Back to live data', pt: 'Voltar aos dados reais' },
      simText: { en: 'SIMULATION · Red wind warning, gusts of 95 km/h. Unplug your devices!', pt: 'SIMULAÇÃO · Aviso vermelho de vento, rajadas de 95 km/h. Desliga os aparelhos!' },
    };
    const LEVEL = { green: 0, yellow: 1, orange: 2, red: 3 };
    const LVL_NAME = { yellow: { en: 'Yellow', pt: 'amarelo' }, orange: { en: 'Orange', pt: 'laranja' }, red: { en: 'Red', pt: 'vermelho' } };
    const TYPES = { 'Vento': 'wind', 'Precipitação': 'rain', 'Agitação Marítima': 'rough sea', 'Nevoeiro': 'fog', 'Tempo Quente': 'hot weather', 'Tempo Frio': 'cold weather', 'Neve': 'snow', 'Trovoada': 'thunderstorms' };
    const WIND = { 1: { en: 'weak', pt: 'fraco' }, 2: { en: 'moderate', pt: 'moderado' }, 3: { en: 'strong', pt: 'forte' }, 4: { en: 'very strong', pt: 'muito forte' } };
    const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

    screen.innerHTML = `
      <div class="storm">
        <div class="siren" data-lvl="none"><i></i><span></span></div>
        <div class="storm-txt"><p class="storm-status">${L(T.loading)}</p><p class="storm-fc"></p><p class="storm-src"></p></div>
      </div>
      <div class="ctl-row"><button type="button" class="pbtn pbtn-sm" data-sim>${L(T.sim)}</button></div>`;
    const siren = screen.querySelector('.siren'), status = screen.querySelector('.storm-status');
    const fc = screen.querySelector('.storm-fc'), src = screen.querySelector('.storm-src'), simBtn = screen.querySelector('[data-sim]');
    let live = null, simulating = false, gone = false;

    function show() {
      if (simulating) { siren.dataset.lvl = 'red'; status.textContent = L(T.simText); simBtn.textContent = L(T.live); return; }
      simBtn.textContent = L(T.sim);
      if (!live) return;
      if (live.error) { siren.dataset.lvl = 'none'; status.textContent = L(T.fail); fc.textContent = src.textContent = ''; return; }
      siren.dataset.lvl = live.level;
      status.textContent = live.level === 'green' ? L(T.clear)
        : fill(L(T.warn), { lvl: L(LVL_NAME[live.level]), what: live.types.map(t => (kit.lang() === 'pt' ? t.toLowerCase() : TYPES[t] || t)).join(', ') });
      fc.textContent = live.today ? fill(L(T.today), { min: Math.round(live.today.tMin), max: Math.round(live.today.tMax), rain: Math.round(live.today.precipitaProb), dir: live.today.predWindDir, wind: L(WIND[live.today.classWindSpeed] || WIND[1]) }) : '';
      src.textContent = L(T.source);
    }
    simBtn.addEventListener('click', () => { simulating = !simulating; show(); });

    Promise.all([
      fetch('https://api.ipma.pt/open-data/forecast/warnings/warnings_www.json').then(r => r.json()),
      fetch('https://api.ipma.pt/open-data/forecast/meteorology/cities/daily/1110600.json').then(r => r.json()),   // 1110600 = Lisbon
    ]).then(([warnings, forecast]) => {
      const now = Date.now();
      const active = warnings.filter(w => w.idAreaAviso === 'LSB' && new Date(w.startTime) <= now && now <= new Date(w.endTime));
      const level = active.reduce((m, w) => (LEVEL[w.awarenessLevelID] > LEVEL[m] ? w.awarenessLevelID : m), 'green');
      live = { level, types: active.filter(w => w.awarenessLevelID === level).map(w => w.awarenessTypeName), today: forecast.data && forecast.data[0] };
    }).catch(() => { live = { error: true }; }).finally(() => { if (!gone) show(); });
    return () => { gone = true; };   // a language switch re-renders the whole arcade
  };

  /* Claude Usage Buddy: drag the usage and the guardian reacts */
  DEMOS.buddy = screen => {
    const T = {
      five: { en: '5-hour session', pt: 'Sessão de 5 horas' }, week: { en: 'Weekly', pt: 'Semanal' },
      ok: { en: 'Plenty left. Keep going.', pt: 'Ainda há muito. Continua.' },
      sweat: { en: 'Getting close to the limit…', pt: 'Quase no limite…' },
      ko: { en: 'Limit reached: time for a break!', pt: 'Limite atingido: hora de uma pausa!' },
    };
    screen.innerHTML = `
      <div class="buddy">
        <canvas class="guardian buddy-g" width="40" height="30" title="Click me"></canvas>
        <div class="buddy-ctl">
          <label><span>${L(T.five)}</span><input type="range" min="0" max="100" value="42" data-k="five"><b>42%</b></label>
          <label><span>${L(T.week)}</span><input type="range" min="0" max="100" value="18" data-k="week"><b>18%</b></label>
          <p class="buddy-mood" aria-live="polite"></p>
        </div>
      </div>`;
    const g = kit.makeGuardian(screen.querySelector('canvas'));
    const moodEl = screen.querySelector('.buddy-mood');
    let mood = 'ok';
    function update() {
      const v = {};
      screen.querySelectorAll('input').forEach(inp => { v[inp.dataset.k] = +inp.value; inp.nextElementSibling.textContent = inp.value + '%'; inp.style.setProperty('--v', inp.value + '%'); });
      const next = v.five >= 100 || v.week >= 100 ? 'ko' : v.five >= 80 || v.week >= 90 ? 'sweat' : 'ok';   // same rules as the widget
      if (next !== mood) g.react(next === 'ok' ? 'cheer' : 'hop');
      mood = next; g.setMood(mood);
      moodEl.textContent = L(T[mood]);
      moodEl.dataset.mood = mood;
    }
    screen.addEventListener('input', update);
    update();
    return () => {};
  };

  /* AI agent for Discord: a replay of a typical exchange */
  DEMOS.chat = screen => {
    const T = { replay: { en: 'Replay', pt: 'Repetir' }, note: { en: 'A replay of a typical exchange', pt: 'Repetição de uma conversa típica' } };
    const SCRIPT = [
      ['user', { en: '/ask what changed in Python 3.13?', pt: '/ask o que mudou no Python 3.13?' }],
      ['tool', 'web_search("Python 3.13 what\'s new")'],
      ['tool', 'fetch_page("docs.python.org/3.13/whatsnew")'],
      ['bot', {
        en: 'Python 3.13 brings a new interactive interpreter with multi-line editing and colour, an experimental free-threaded build that can run without the GIL, and an experimental JIT compiler.',
        pt: 'O Python 3.13 traz um novo interpretador interativo com edição em várias linhas e cores, uma build experimental sem GIL (free-threaded) e um compilador JIT experimental.',
      }],
    ];
    screen.innerHTML = `<div class="chat"></div><div class="ctl-row"><button type="button" class="pbtn pbtn-sm" data-replay>${L(T.replay)}</button><span class="chat-note">${L(T.note)}</span></div>`;
    const box = screen.querySelector('.chat');
    let timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    function play() {
      timers.forEach(clearTimeout); timers = []; box.innerHTML = '';
      let at = 200;
      SCRIPT.forEach(([who, text]) => {
        const words = L(text).split(' ');
        later(() => {
          const el = document.createElement('p');
          el.className = 'msg-' + who;
          el.innerHTML = `<b>${who === 'user' ? 'you' : who === 'tool' ? '⚙ tool' : 'bot'}</b> <span></span>`;
          box.append(el);
          const span = el.querySelector('span');
          if (who !== 'bot' || kit.reduced) { span.textContent = words.join(' '); return; }
          words.forEach((w, n) => later(() => { span.textContent += (n ? ' ' : '') + w; }, n * 70));
        }, at);
        at += who === 'bot' ? words.length * 70 + 400 : 900;
      });
    }
    screen.querySelector('[data-replay]').addEventListener('click', play);
    play();
    return () => timers.forEach(clearTimeout);
  };

  /* ------------------------------------------------------------------ the arcade frame */
  let current = root.dataset.default || CARTRIDGES[0].id, cleanup = () => {};

  function render() {
    const cart = CARTRIDGES.find(c => c.id === current) || CARTRIDGES[0];
    root.innerHTML = `
      <div class="win carts">
        <p class="win-label">${L(UI.pick)}</p>
        <ul class="cart-list" role="tablist" aria-orientation="vertical">
          ${CARTRIDGES.map(c => `<li><button type="button" role="tab" id="cart-${c.id}" data-cart="${c.id}" aria-controls="cart-panel" aria-selected="${c.id === cart.id}" tabindex="${c.id === cart.id ? 0 : -1}">
            <span class="px-ic">${kit.icon(c.icon)}</span><span class="cart-name"><b>${L(c.name)}</b><small>${L(c.sub)}</small></span></button></li>`).join('')}
        </ul>
        <p class="cart-hint">${L(UI.hint)}</p>
      </div>
      <article class="win cart-panel" id="cart-panel" role="tabpanel" aria-labelledby="cart-${cart.id}">
        <p class="p-tag"><span class="px-ic">${kit.icon(cart.icon)}</span>${L(cart.tag)}</p>
        <h3>${L(cart.name)}</h3>
        <div class="screen" tabindex="-1"></div>
        <p class="cart-desc">${L(cart.desc)}</p>
        <ul class="q-list">${L(cart.points).map(p => `<li>${p}</li>`).join('')}</ul>
        ${cart.patches ? `<p class="cart-patches"><b>${L(UI.patches)}</b> ${L(cart.patches).map(p => `<span>${p}</span>`).join('')}</p>` : ''}
        <p class="q-gear"><span>${L(UI.gear)}</span> ${cart.gear}</p>
        <div class="cart-links">${cart.links.map(k => `<a class="pbtn pbtn-sm ${k.main ? 'pbtn-main' : ''}" href="${k.href}"${k.local ? '' : ' target="_blank" rel="noopener"'}>${k.main ? '<span class="cur" aria-hidden="true"></span>' : ''}${L(k.label)}</a>`).join('')}</div>
      </article>`;
    cleanup();
    cleanup = DEMOS[cart.demo](root.querySelector('.screen')) || (() => {});
  }

  function select(id, focus) {
    current = id;
    render();
    if (focus) root.querySelector(`[data-cart="${id}"]`).focus();
  }
  root.addEventListener('click', e => { const b = e.target.closest('[data-cart]'); if (b && b.dataset.cart !== current) select(b.dataset.cart, true); });
  root.addEventListener('keydown', e => {
    if (!e.target.closest('[data-cart]')) return;
    const ids = CARTRIDGES.map(c => c.id), n = ids.indexOf(current);
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); select(ids[(n + step + ids.length) % ids.length], true); }
  });
  kit.onLang(render);
  render();
})();
