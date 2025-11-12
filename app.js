let listaNumerosSorteados = [];
let limiteTentativa = 10;
//let para declarar uma variavel, essa variavel recebe nossa funçao que gera um numero pseudo aleatorio
let numeroSecreto = gerarNumeroAleatorio();
console.log(numeroSecreto);//esse trecho é para termos acesso ao numero secreto, apenas para testes
let tentativas = 1;
mensagemInicial();
//criamos essa funçao para evitar ficar reecrevendo o mesmo codigo
//essa funçao possui parametros, onde na criaçao definimos e no metodos usamos esse parametros passados
function exibirTextoNaTela (tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}
//usando a funçao que criamos 
//exibirTextoNaTela('h1', 'Jogo do número secreto');
//exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
//criando funçao para veriifcar o chute, essa funçao nao tem parametros
function verificarChute(){
    let chute = parseInt(document.querySelector('input').value);
    //como precisamos pegar o valor de um imput no nosso front, pegamos a variavel chute
    // e atribuimos um comando de captura do imput e o value, para mostra que queremos apenas os valores
    if (chute == numeroSecreto){
        let palavraTentativa = tentativas > 1 ?'tentativas':'tentativa';
        let mensagemTentativa = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('h1','Você acertou');
        exibirTextoNaTela('p',mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(chute>numeroSecreto){
            exibirTextoNaTela('h1','Errou!');
            exibirTextoNaTela('p','o Numero é menor');
        }else{
            exibirTextoNaTela('h1', 'Errou');
            exibirTextoNaTela('p', 'o numero é maior');
        }
        tentativas++;
        limparCampo();
    };
};
function gerarNumeroAleatorio() {
    //essa funçao gera um numero aleatorio
    //colocamos um retun, para que a funçao guarde e exiba o valor
    //a funçao parseint usada para pegar a parte inteira do numero do comando math.random
    let numeroEscolhido = parseInt(Math.random() * limiteTentativa + 1);
    let quantidadeNaLista = listaNumerosSorteados.length;
    if(quantidadeNaLista ==limiteTentativa){
        listaNumerosSorteados = [];
    }
    if(listaNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    }else{
        listaNumerosSorteados.push(numeroEscolhido);
        console.log(listaNumerosSorteados)
        return numeroEscolhido;
    }
};
function limparCampo() {
    let chute = document.querySelector('input');
    chute.value ='';    
};

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas=1;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
};
function mensagemInicial(){
        exibirTextoNaTela('h1', 'Jogo do número secreto');
        exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}; 

