
let listaDeNumerosSorteados = [];
let numeroLimite = 50;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 50');
}

exibirMensagemInicial();

function verificarChute() {

    // Captura o campo onde o jogador digita o palpite
    let campoChute = document.querySelector('input');

    // Guarda o valor digitado pelo jogador
    let valorDigitado = campoChute.value;

    // Verifica se o campo está vazio
    if (valorDigitado.trim() === '') {
        exibirTextoNaTela('p', 'Digite um número antes de chutar!');
        campoChute.focus();
        return;
    }

    // Converte o valor digitado para número
    let chute = Number(valorDigitado);

    // Verifica se o número é inteiro
    if (!Number.isInteger(chute)) {
        exibirTextoNaTela('p', 'Digite somente números inteiros!');
        campoChute.focus();
        return;
    }

    // Verifica se o número está dentro do intervalo permitido
    if (chute < 1 || chute > numeroLimite) {
        exibirTextoNaTela('p', 'Digite um número entre 1 e 50!');
        campoChute.focus();
        return;
    }

    // Verifica se o jogador acertou
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');

        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';

        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;

        exibirTextoNaTela('p', mensagemTentativas);

        document.getElementById('reiniciar').removeAttribute('disabled');

        document.querySelector('.container__imagem-pessoa').src = './img/robot.png';

    } else {

        // Informa se o número secreto é maior ou menor
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior');
        }

        // Conta somente as tentativas válidas
        tentativas++;

        limparCampo();
    }
}

// Gera um número aleatório sem repetir números já sorteados
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

// Limpa o campo de digitação
function limparCampo() {
    let campoChute = document.querySelector('input');
    campoChute.value = '';
}

// Reinicia o jogo
function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();

    document.getElementById('reiniciar').setAttribute('disabled', true);

    document.querySelector('.container__imagem-pessoa').src = './img/ia.png';
}
