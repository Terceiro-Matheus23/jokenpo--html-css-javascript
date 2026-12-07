const pedra = document.querySelector('.pedra');
const papel = document.querySelector('.papel');
const tesoura = document.querySelector('.tesoura');

const result = document.querySelector('.resposta');


const form1 = document.querySelector('#pontuacao-jogador');
const form2 = document.querySelector('#pontuacao-alexa');


let pontosJogador = 0;
let pontosIA = 0;


form1.textContent = pontosJogador;
form2.textContent = pontosIA;





pedra.addEventListener('click', 
    function() {
   let escolha = computador();
   resultado(escolha);

   const escolhaJogador = "pedra";

if (escolha === 0){
    result.textContent = 'Empate';}
    else if (escolha === 1){
        pontosIA++;
        form2.textContent = pontosIA;
       result.textContent = 'Você Perdeu';
    }
    else {
       pontosJogador++;
       form1.textContent = pontosJogador;
       result.textContent = 'Você Ganhou';
    }
}
)


papel.addEventListener('click',
    function() {
   let escolha = computador();
   const escolhaJogador = "papel";
   resultado(escolha);


if (escolha === 0){
    pontosJogador++;
    form1.textContent = pontosJogador;
    result.textContent = 'Você Ganhou';
}
else if (escolha === 1){
    result.textContent = 'Empate';
}
else {
    pontosIA++;
    form2.textContent = pontosIA;
    result.textContent = 'Você Perdeu';
}

    }
)

tesoura.addEventListener('click',
    function() { 
        let escolha = computador();
        const escolhaJogador = "tesoura";
        resultado(escolha);

if (escolha === 0){
    pontosIA++;
    form2.textContent = pontosIA;
    result.textContent = 'Você Perdeu';
}
else if (escolha === 1){
    pontosJogador++;
    form1.textContent = pontosJogador;
    result.textContent = 'Você Ganhou';
}
else {
    result.textContent = 'Empate';
}
 } 
)


function computador(){
    let escolhaIA = Math.floor(Math.random() * 3);
    return escolhaIA;
}


let escolha = computador();


function resultado(escolha){
    if (escolha === 0){
        result.textContent = 'pedra';
    }
    else if (escolha === 1){
        result.textContent = 'papel';
    }
    else{
        result.textContent = 'tesoura';
    }
}



