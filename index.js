function irpara(id){
  const telas = document.querySelectorAll(".tela");
  telas.forEach(tela => tela.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
};

function voltar(){
  irpara("tela-menu");
};

const perguntas = {
  "capital do brasil?": ["Brasília","algum lugar","pitagoras?"," *nome completo do seu pai"],

};

const alt_certa = {
  "capital do brasil?": 0,
};

let numb_alt = 0;
let acertos = 0;
let indiceAtual = 0;
/*let total = Object.keys(perguntas).length;*/
let listaPerguntas = Object.keys(perguntas);
let total = listaPerguntas.length;

function nova_quest(){
  indiceAtual++;
  let caixas = document.querySelectorAll(".alt");
  caixas.forEach(caixas => caixas.checked = false);
  alert(indiceAtual);
}
function erro(){
  document.querySelectorAll(".div-alts").forEach(caixa => {
  caixa.style.borderColor = "red";
  });
}



function mostrar_quest(){
  let marcada =  document.querySelector(".alt:checked");
  

  total = listaPerguntas.length
  
  if(!marcada){
      erro();
    return;
  }
  
  document.querySelectorAll(".div-alts").forEach(caixa => {
  caixa.style.borderColor = " #333";
  });
  
  let alternativa_certa = marcada.value;
  let questao_da_vez = listaPerguntas[indiceAtual];
  let alt_da_vez = perguntas[questao_da_vez];
  let correta_da_vez = alt_certa[questao_da_vez];
  
  if (indiceAtual === total ){
   alert("acabou")
   indiceAtual = 0;
   numb_alt = 0;
   acertos = 0;
 }

  document.getElementById("texto_pergunta").innerText = questao_da_vez;
  document.getElementById("alt1c").innerText = alt_da_vez[0];
  document.getElementById("alt2c").innerText = alt_da_vez[1];
  document.getElementById("alt3c").innerText = alt_da_vez[2];
  document.getElementById("alt4c").innerText = alt_da_vez[3];

  if (Number(alternativa_certa) === correta_da_vez){
    alert("acertou");
    acertos++;
    document.getElementById("acertos").innerText = "acertos:" + acertos;
  } else {
    alert("errou kk burrão");
  }
  numb_alt++;
  document.getElementById("num_alt").innerText = "Questão:" + numb_alt;
  nova_quest();
}


function enviar(){
  let enunciado = document.getElementById("enunciado").value;
  let alts = [
    document.getElementById("alt1a").value,
    document.getElementById("alt2a").value,
    document.getElementById("alt3a").value,
    document.getElementById("alt4a").value
  
  ];
  
  
  let alt_correta = Number(document.querySelector(".op:checked").value);
  perguntas[enunciado] = alts;
  alt_certa[enunciado] = alt_correta;
  
  
  alert("quest:`" + enunciado + "`|" + alts + "|" + alt_correta);
  listaPerguntas = Object.keys(perguntas);
  total= listaPerguntas.length;

  document.querySelectorAll("#tela-menu-criar input").forEach( input =>{
   if (input.type === "checkbox"){
    input.checked = false;
   } else {
     input.value = "";
   }
  });
  let caixas = document.querySelectorAll(".op");
   caixas.forEach(caixa=> caixas.checked = false);
  
  document.getElementById("enunciado").value = "";
  document.getElementById("alt1a").value = " ";
  document.getElementById("alt2a").value = " ";
  document.getElementById("alt3a").value = " ";
  document.getElementById("alt4a").value = " ";
}

function comecar(){
  indiceAtual= 0;
  acertos = 0;
  numb_alt = 1;
  
  document.getElementById("num_alt").innerText = "Questao: " + numb_alt;
  
  let questao_da_vez = listaPerguntas[indiceAtual];
  let alt_da_vez = perguntas[questao_da_vez];
  document.getElementById("texto_pergunta").innerText = questao_da_vez;
  document.getElementById("alt1c").innerText = alt_da_vez[0];
  document.getElementById("alt2c").innerText = alt_da_vez[1];
  document.getElementById("alt3c").innerText = alt_da_vez[2];
  document.getElementById("alt4c").innerText = alt_da_vez[3];
  
  
}
