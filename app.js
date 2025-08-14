       let listanumeroSortedos = [];
       let numeroLimite = 10;
       let listaDeNumerosSorteados = [];
        let numeroSecreto = gerarNumeroAleatorio();
        let tentativa = 1

        function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;

    if (typeof responsiveVoice !== 'undefined') {
        responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
    } else {
        console.warn("responsiveVoice não está carregado!");
    }
}
       
 function exibirMensagemInicial() {
            exibirTextoNaTela('h1', 'jogo do número secreto');
            exibirTextoNaTela('p', 'escolha um número entre 1 e 10');
        }
       
            exibirMensagemInicial();
            function verificarChute() {
            let chute = document.querySelector('input').value;

        if (chute == numeroSecreto) {
            exibirTextoNaTela('h1', 'acertou!!');
            let palavraTentativa= tentativa > 1 ? 'tentativas' : 'tentativa'
            let win = `voce descobriu o numero secreto com ${tentativa} ${palavraTentativa}!` 
            exibirTextoNaTela('p', win);
        document.getElementById('reiniciar').removeAttribute ('disabled');
    } else {
          if (chute > numeroSecreto) {
          exibirTextoNaTela('p', 'o numero secreto é menor');
                } else {
                    exibirTextoNaTela('p', 'o numero secreto é maior');

                }
                tentativa++;
                limparCampo();
            }
        }
        
        function gerarNumeroAleatorio() {
            let numeroEscolhido = parseInt(Math.random() * numeroLimite  +1);
            let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
            
            if( quantidadeDeElementosNaLista == numeroLimite) {
                listanumeroSortedos = [];
            }
            if (listanumeroSortedos.includes(numeroEscolhido)) {
                return gerarNumeroAleatorio();
            }else{
                listanumeroSortedos.push(numeroEscolhido);
                console.log(listanumeroSortedos);
                return numeroEscolhido;
            }
        }
        
        function limparCampo() {
        chute = document.querySelector ('input');
        chute.value = '';
        }
        
       function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial()
    document.getElementById('reiniciar').setAttribute('disabled', true); 
}

       


