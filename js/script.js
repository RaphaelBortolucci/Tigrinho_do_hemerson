let numeroSecreto;
let chances;
let pontos = 100;

// iniciar jogo
function iniciar() {
    let range = document.querySelector('input[name="range"]:checked').value;
    chances = parseInt(document.querySelector('input[name="tentativas"]:checked').value);

    numeroSecreto = Math.floor(Math.random() * (parseInt(range) + 1));

    document.getElementById("mensagem").innerText = "";
    document.getElementById("chances").innerText = "Chances: " + chances;
    document.getElementById("pontos").innerText = "Pontos: " + pontos;
}

// jogar
function jogar() {
    let chute = document.getElementById("chute").value;

    if (chances <= 0) {
        document.getElementById("mensagem").innerText = "Você perdeu! Número era " + numeroSecreto;
        return;
    }

    if (chute == numeroSecreto) {
        document.getElementById("mensagem").innerText = "Acertou!";
        document.getElementById("pontos").innerText = "Pontuação final: " + pontos;
    } else {
        chances--;
        pontos -= 10;

        if (chute > numeroSecreto) {
            document.getElementById("mensagem").innerText = "Muito alto!";
        } else {
            document.getElementById("mensagem").innerText = "Muito baixo!";
        }

        document.getElementById("chances").innerText = "Chances: " + chances;
    }
}

// reiniciar
function reiniciar() {
    pontos = 100;
    iniciar();
}

// inicia automaticamente
iniciar();