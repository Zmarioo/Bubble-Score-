// Estado Global
const state = {
    score: 0,
    spawnTimer: null,
    running: false,
};

// Config das bolhas
const config = {
    minSize: 40,
    maxSize: 100,
    minDuration: 5,
    maxDuration: 12,
    spawnInterval: 900,
};

// Elementos
const telainicial = document.getElementById('tela-inicial');
const telajogo    = document.getElementById('tela-de-jogo');
const btnjogar    = document.getElementById('btn-jogar');
const btnmenu     = document.getElementById('btn-menu');
const scoreEl     = document.getElementById('score');
const arena       = document.getElementById('game-arena');

// Navegação das telas
function showScreen(id) {
    document.querySelectorAll('.tela, #tela-inicial').forEach(s => {
        s.style.display = 'none';
        s.style.opacity = '0';
    });

    const target = document.getElementById(id);
    target.style.display = 'flex';

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            target.style.opacity = '1';
        });
    });
}

// Transição do click, menu para o jogo
btnjogar.addEventListener('click', () => {
    showScreen('tela-de-jogo');
    startGame();
});

// Transição do click, jogo para o menu
btnmenu.addEventListener('click', () => {
    stopGame();
    showScreen('tela-inicial');
    resetGame();
});

// Função para iniciar o jogo
function startGame() {
    state.running = true;
    clearArena();
    spawnLoop();
}

// Parar o jogo, limpando timers e arena
function stopGame() {
    state.running = false;
    clearInterval(state.spawnTimer);
    clearArena();
}

// Resetar o jogo, zerando o score e atualizando a interface
function resetGame() {
    state.score = 0;
    scoreEl.textContent = '0';
}

// Limpar a arena, removendo todas as bolhas
function clearArena() {
    arena.innerHTML = '';
}

// Loop de spawn das bolhas
function spawnLoop() {
    spawnBubble();
    state.spawnTimer = setInterval(() => {
        if (state.running) spawnBubble();
    }, config.spawnInterval);
}

// Como a bolha é criada, posicionada e animada
function spawnBubble() {
    const size     = rand(config.minSize, config.maxSize);
    const duration = rand(config.minDuration, config.maxDuration);
    const arenaW   = arena.offsetWidth;
    const leftPct  = ((Math.random() * (arenaW - size)) / arenaW) * 100;

    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    bubble.style.width             = size + 'px';
    bubble.style.height            = size + 'px';
    bubble.style.left              = leftPct + '%';
    bubble.style.bottom            = `-${size}px`;
    bubble.style.animationDuration = duration + 's';

    bubble.addEventListener('click', (e) => {
        e.stopPropagation();
        popBubble(bubble);
    });

    bubble.addEventListener('animationend', () => bubble.remove());
    arena.appendChild(bubble);
}

// Estourar a bolha com animação e +1
function popBubble(bubble) {
    // Pega posição antes de animar
    const rect = bubble.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;

    // Para a animação de subida e toca a de estouro
    bubble.style.animation = 'none'; // cancela o rise
    bubble.classList.add('bubble-pop');

    // Remove a bolha quando a animação de pop terminar
    bubble.addEventListener('animationend', () => bubble.remove(), { once: true });

    // Atualiza score
    state.score++;
    scoreEl.textContent = state.score;
    animateScore();

    // Texto +1 flutuante
    spawnPopText(cx, cy);
}

// Animar o score
function animateScore() {
    scoreEl.classList.remove('pop-anim');
    void scoreEl.offsetWidth;
    scoreEl.classList.add('pop-anim');
    scoreEl.addEventListener('transitionend', () => {
        scoreEl.classList.remove('pop-anim');
    }, { once: true });
}

// Texto +1 flutuante
function spawnPopText(cx, cy) {
    const t = document.createElement('div');
    t.classList.add('pop-text');
    t.textContent    = '+1';
    t.style.left     = (cx - 16) + 'px';
    t.style.top      = (cy - 16) + 'px';
    t.style.position = 'fixed';
    document.body.appendChild(t);
    t.addEventListener('animationend', () => t.remove());
}

// Utilitário: número aleatório entre min e max
function rand(min, max) {
    return Math.random() * (max - min) + min;
}

// Mute (chamado no HTML)
let muted = false;
function toggleMute() {
    muted = !muted;
    const iconeSom  = document.getElementById('icone-som');
    const iconeMudo = document.getElementById('icone-mudo');
    iconeSom.style.display  = muted ? 'none'         : 'inline-block';
    iconeMudo.style.display = muted ? 'inline-block' : 'none';
}

