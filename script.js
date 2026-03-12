/**
 * Variáveis de configuração (fáceis de alterar)
 */
let tamanhoQuadrado = 20; // Tamanho de cada "bloco" da cobra/fruta
let velocidade = 100; // Tempo em milissegundos (quanto menor, mais rápido)
let corCobra = 'green'; // Cor da cobra
let corComida = 'red'; // Cor da fruta

/**
 * Configurações iniciais do jogo
 */
const canvas = document.getElementById('snakeGame');
const ctx = canvas.getContext('2d');
let cobra = [{ x: 200, y: 200 }]; // Posição inicial da cobra
let direcao = { x: 0, y: 0 }; // Direção inicial (parada)
let comida = { x: 0, y: 0 }; // Posição da comida
let pontos = 0; // Pontuação inicial
let gameInterval = null;

// Gera posição inicial da comida e começa o loop
gerarComida();
desenhar();
gameInterval = setInterval(loop, velocidade);

/**
 * Funções principais do jogo
 */
function loop() {
  mover();
  if (verificarGameOver()) {
    clearInterval(gameInterval);
    alert('Game Over! Sua pontuação: ' + pontos);
    return;
  }
  desenhar();
}

/**
 * Desenha a cobra, a comida e a pontuação
 */
function desenhar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Desenha comida
  ctx.fillStyle = corComida;
  ctx.fillRect(comida.x, comida.y, tamanhoQuadrado, tamanhoQuadrado);

  // Desenha cobra
  ctx.fillStyle = corCobra;
  for (let i = 0; i < cobra.length; i++) {
    const parte = cobra[i];
    ctx.fillRect(parte.x, parte.y, tamanhoQuadrado, tamanhoQuadrado);
  }

  // Pontuação
  ctx.fillStyle = 'black';
  ctx.font = '16px sans-serif';
  ctx.fillText('Pontos: ' + pontos, 8, 20);
}

/**
 * Move a cobra, trata comida e crescimento
 */
function mover() {
  const cabeca = { x: cobra[0].x + direcao.x * tamanhoQuadrado, y: cobra[0].y + direcao.y * tamanhoQuadrado };
  if (direcao.x === 0 && direcao.y === 0) return; // parada

  cobra.unshift(cabeca);

  // Se comeu a comida
  if (cabeca.x === comida.x && cabeca.y === comida.y) {
    pontos++;
    gerarComida();
  } else {
    cobra.pop();
  }
}

/**
 * Gera comida em posição aleatória não ocupada pela cobra
 */
function gerarComida() {
  const cols = canvas.width / tamanhoQuadrado;
  const rows = canvas.height / tamanhoQuadrado;

  function posValida(x, y) {
    return !cobra.some(p => p.x === x && p.y === y);
  }

  let x, y;
  do {
    x = Math.floor(Math.random() * cols) * tamanhoQuadrado;
    y = Math.floor(Math.random() * rows) * tamanhoQuadrado;
  } while (!posValida(x, y));

  comida.x = x;
  comida.y = y;
}

/**
 * Verifica colisões com parede ou com o próprio corpo
 */
function verificarGameOver() {
  const cabeca = cobra[0];
  // Colisão com as paredes
  if (cabeca.x < 0 || cabeca.x >= canvas.width || cabeca.y < 0 || cabeca.y >= canvas.height) return true;

  // Colisão com o próprio corpo
  for (let i = 1; i < cobra.length; i++) {
    if (cabeca.x === cobra[i].x && cabeca.y === cobra[i].y) return true;
  }
  return false;
}

/**
 * Controle do teclado (setas e WASD)
 */
document.addEventListener('keydown', function (e) {
  const tecla = e.key;

  // Evita reversão imediata
  if ((tecla === 'ArrowLeft' || tecla === 'a') && direcao.x !== 1) {
    direcao = { x: -1, y: 0 };
  } else if ((tecla === 'ArrowRight' || tecla === 'd') && direcao.x !== -1) {
    direcao = { x: 1, y: 0 };
  } else if ((tecla === 'ArrowUp' || tecla === 'w') && direcao.y !== 1) {
    direcao = { x: 0, y: -1 };
  } else if ((tecla === 'ArrowDown' || tecla === 's') && direcao.y !== -1) {
    direcao = { x: 0, y: 1 };
  }
});

// Ajusta velocidade dinamicamente (opcional)
function setVelocidade(novaVelocidade) {
  velocidade = novaVelocidade;
  if (gameInterval) clearInterval(gameInterval);
  gameInterval = setInterval(loop, velocidade);
}
