// Gerar número secreto entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativasMax = 10;
let tentativasRestantes = tentativasMax;

const inputPalpite = document.getElementById("palpite");
const btnChutar = document.getElementById("btnChutar");
const mensagem = document.getElementById("mensagem");
const tentativasRestantesEl = document.getElementById("tentativasRestantes");

tentativasRestantesEl.textContent = `Tentativas restantes: ${tentativasRestantes}`;

btnChutar.addEventListener("click", function() {
    let palpite = parseInt(inputPalpite.value);

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número válido entre 1 e 100!";
        return;
    }

    tentativasRestantes--;

    if (palpite === numeroSecreto) {
        mensagem.textContent = `🎉 Parabéns! Você acertou! O número secreto era ${numeroSecreto}.`;
        btnChutar.disabled = true;
        inputPalpite.disabled = true;
    } else if (tentativasRestantes === 0) {
        mensagem.textContent = `😢 Você perdeu! O número secreto era ${numeroSecreto}.`;
        btnChutar.disabled = true;
        inputPalpite.disabled = true;
    } else {
        if (palpite < numeroSecreto) {
            mensagem.textContent = "O número secreto é MAIOR!";
        } else {
            mensagem.textContent = "O número secreto é MENOR!";
        }
    }

    tentativasRestantesEl.textContent = `Tentativas restantes: ${tentativasRestantes}`;
    inputPalpite.value = "";
    inputPalpite.focus();
});
