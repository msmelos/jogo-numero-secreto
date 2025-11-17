let listaNumerosSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
}

exibirMensagemInicial() ;

function verificarChute() {
    let chute  = document.querySelector("input").value;
    
    if (chute == numeroSecreto) {
        exibirTextoTela('h1', "Acertou!");
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o numero secreto com ${tentativas} ${palavraTentativa }!`;
        exibirTextoTela('p', mensagemTentativas);

        document.getElementById("reiniciar").removeAttribute("disabled");

    } else {

        if (chute > numeroSecreto) {
            exibirTextoTela ('p', 'O número secreto é menor');
        } else {
            exibirTextoTela ('p', 'O número secreto é maior');
        }

        tentativas++;

        limparCampo();

    }
}

function gerarNumeroAleatorio() {

    let numeroEscolhido = parseInt(Math.random() * 10 + 1);

    if (listaNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
         listaNumerosSorteados.push(numeroEscolhido);
         return numeroEscolhido;
    }
}

function limparCampo() {
    chute  = document.querySelector("input");
    chute.value = '';
}

function exibirMensagemInicial() {

    exibirTextoTela("h1", "Jogo do Número Secreto");
    exibirTextoTela("p", "Escolhar um numéro entre 1 a 10");
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio ();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial(); 
    document.getElementById("reiniciar").setAttribute("disabled", true);

}