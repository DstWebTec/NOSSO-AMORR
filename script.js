// 1. COLOQUE A DATA DE VOCÊS AQUI (Formato: AAAA-MM-DDTHH:MM:SS)
const datameuamor = new Date("2026-11-04T19:00:00");

function atualizarContador() {
    const agora = new Date();
    const diferenca = agora - datameuamor

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferenca / 1000 / 60) % 60);
    const segundos = Math.floor((diferenca / 1000) % 60);

    document.getElementById("dias").innerText = dias;
    document.getElementById("horas").innerText = horas;
    document.getElementById("minutos").innerText = minutos;
    document.getElementById("segundos").innerText = segundos;
}

setInterval(atualizarContador, 1000);
atualizarContador();

// 2. GALERIA DE FOTOS (Personalize os caminhos e legendas)
const fotos = [
    { src: "fotos/foto1.jpg", legenda: "O começo de tudo ✨" },
    { src: "fotos/foto2.jpg", legenda: "Um dos meus dias favoritos com você ❤️" },
    { src: "fotos/foto3.jpg", legenda: "Que venham muitos outros momentos!" }
];

let indiceAtual = 0;

function mudarFoto() {
    indiceAtual = (indiceAtual + 1) % fotos.length;
    document.getElementById("foto-atual").src = fotos[indiceAtual].src;
    document.getElementById("legenda-atual").innerText = fotos[indiceAtual].legenda;
}

// 3. CHUVA DE CORAÇÕES CONTÍNUA
function criarCoracao() {
    const container = document.getElementById("hearts-container");
    const coracao = document.createElement("div");
    coracao.classList.add("heart");
    coracao.innerText = ["❤️", "💖", "✨", "💜", "💘"][Math.floor(Math.random() * 5)];
    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.fontSize = (Math.random() * 12 + 16) + "px";
    coracao.style.animationDuration = (Math.random() * 2.5 + 2.8) + "s";
    container.appendChild(coracao);

    setTimeout(() => coracao.remove(), 6000);
}

setInterval(criarCoracao, 600);
setInterval(criarCoracao, 600);

// 4. BOTÃO DE AÇÃO INTERATIVA + MÚSICA + CHUVA FORTE DE CORAÇÕES
function enviarAmor() { 
    const msg = document.getElementById("mensagem-secreta");
    const audio = document.getElementById("musica-amor");
    const juras = document.getElementById("juras-laterais");

    if (msg) {
        msg.classList.remove("hidden");
    }

    if (juras) {
        juras.classList.remove("hidden");
        requestAnimationFrame(() => {
            juras.classList.add("visivel");
        });
    }

    if (audio) {
        audio.volume = 0.7;
        audio.play().catch(() => {
            console.log("Áudio não encontrado ou aguardando interação.");
        });
    }

    for (let i = 0; i < 45; i++) {
        setTimeout(() => {
            criarCoracao();
        }, i * 55);
    }
}

document.addEventListener("click", (event) => {
    const card = event.target.closest(".jura-card");

    document.querySelectorAll(".jura-card.ativo").forEach((el) => {
        el.classList.remove("ativo");
    });

    if (card) {
        card.classList.add("ativo");
    }
});
    // Mostra a caixa de mensagem com animação
    msg.classList.remove("hidden");
    // Toca a música ao clicar (se o arquivo musica.mp3 existir)
    if (audio) {
        audio.volume = 0.7; // Volume agradável (70%)
        audio.play().catch(() => {
            // Caso o arquivo de áudio ainda não esteja na pasta ou haja bloqueio do navegador
            console.log("Áudio não encontrado ou aguardando interação.");
        });
    }

    // Chuva forte de 45 corações em ondas rápidas
    for (let i = 0; i < 45; i++) {
        setTimeout(() => {
            criarCoracao();
        }, i * 55);
    }