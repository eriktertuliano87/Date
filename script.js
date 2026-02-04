const botaoNao = document.querySelector(".nao");
const botaoSim = document.querySelector(".sim");
const mensagem = document.querySelector("#mensagem");
const som = document.querySelector("#somRomantico");
const heartsContainer = document.querySelector("#hearts-container");


botaoNao.addEventListener("click", () => {
    const larguraTela = window.innerWidth;
    const alturaTela = window.innerHeight;

    const larguraBotao = botaoNao.offsetWidth;
    const alturaBotao = botaoNao.offsetHeight;

    const x = Math.random() * (larguraTela - larguraBotao);
    const y = Math.random() * (alturaTela - alturaBotao);

    botaoNao.style.position = "absolute";
    botaoNao.style.left = x + "px";
    botaoNao.style.top = y + "px";
});


function criarCoracoes() {
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("span");
        heart.classList.add("heart");
        heart.innerHTML = "💖";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (2 + Math.random() * 2) + "s";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";

        heartsContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 3000);
    }
}

botaoSim.addEventListener("click", () => {
    mensagem.textContent = "Sabia que você ia aceitar 😍💖";
    mensagem.style.transform = "scale(1.2)";

    som.currentTime = 0;
    som.play();

    criarCoracoes();
});
