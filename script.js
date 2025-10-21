const area = document.getElementById("area");
const pontosEl = document.getElementById("pontos");
const tempoEl = document.getElementById("tempo");
const iniciarBtn = document.getElementById("iniciar");

let pontos = 0;
let tempo = 50;
let timer;
let gerador;
let intervalo = 1000; // intervalo inicial: 1s
let qntquadrado = 1; // começa com 1 quadrado

// Criar um quadrado em posição aleatória
function criarquadrado() {
  const quadrado = document.createElement("div");
  quadrado.classList.add("quadrado");

  const maxX = area.clientWidth - 60;
  const maxY = area.clientHeight - 60;
  const posX = Math.floor(Math.random() * maxX);
  const posY = Math.floor(Math.random() * maxY);

  quadrado.style.left = posX + "px";
  quadrado.style.top = posY + "px";

  quadrado.addEventListener("click", marcarPonto);
  area.appendChild(quadrado);

  // Faz remover depois de um tempo
  setTimeout(() => {
    if (quadrado.parentNode) {
      quadrado.remove();
    }
  }, intervalo);
}

// Marca o ponto
function marcarponto(event) {
  pontos++;
  pontosEl.innerText = "Pontos: " + pontos;
  event.target.remove(); // remove o quadrado clicado
  ajustardificuldade();
}

// Ajusta a  dificuldade conforme a pontuação
function ajustardificuldade() {
  if (pontos % 5 === 0) {
    qntquadrados++; // mais quadrados
    if (intervalo > 300) { // limite mínimo de velocidade
      intervalo -= 100; // mais rápido
    }
    reiniciargerador();
  }
}

// Inicia o jogo
function iniciarJogo() {
  pontos = 0;
  tempo = 50;
  intervalo = 1000;
  qntquadrados = 1;

  pontosEl.innerText = "Pontos: 0";
  tempoEl.innerText = "Tempo: " + tempo;
  area.innerHTML = "";

  clearInterval(timer);
  clearInterval(gerador);

  timer = setInterval(() => {
    tempo--;
    tempoEl.innerText = "Tempo: " + tempo;
    if (tempo <= 0) {
      clearInterval(timer);
      clearInterval(gerador);
      fimDeJogo();
    }
  }, 1000);

  reiniciarGerador();
}

// reinicia o gerador de quadrados com uma nova dificuldade
function reiniciarGerador() {
  clearInterval(gerador);
  gerador = setInterval(() => {
    for (let i = 0; i < qntquadrados; i++) {
      criarQuadrado();
    }
  }, intervalo);
}

// fim do jogo 
function fimDeJogo() {
  area.innerHTML = "";
  alert("⏱ Tempo acabou! Você fez " + pontos + " pontos!");
}

iniciarBtn.addEventListener("click", iniciarJogo);
