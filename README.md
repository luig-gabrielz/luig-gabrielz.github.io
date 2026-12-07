 <!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="index.css"/>
</head>

<body>
  <div id="div-principal">

   <div id="tela-menu" class="tela ativa">
    <h1>Tela menu</h1>
    <button onclick="irpara('tela-quest')" class="botao-bonito">jogar</button>
    <button onclick="irpara('tela-criar')" class="botao-bonito">criar</button>
   </div>


    
   <div id="tela-criar" class="tela">
    <h1>Crie questões</h1>
    <div id="tela-menu-criar" >
      
      <div id="tela-enunciado-criar" class="separacao" >
        <h2> Escreva sua pergunta:</h2>
        <input id="enunciado" placeholder="enunciado"><br>
        
      </div>
      <div class="separacao">
        <h2>Escreva as alternativas/ Marque a questão correta</h2>
      <input id="alt1a" placeholder="alternativa 1"><input id="alt1b" type="checkbox" class="op" value="0"><br>
      <input id="alt2a" placeholder="alternativa 2"><input id="alt2b" type="checkbox" class="op" value="1"><br>
      <input id="alt3a" placeholder="alternativa 3"><input id="alt3b" type="checkbox" class="op" value="2"><br>
      <input id="alt4a" placeholder="alternativa 4"><input id="alt4b" type="checkbox" class="op" value="3"><br>
     </div>
      
      <div class="separacao">
      <button onclick="enviar()" class="botao-bonito">enviar</button>
      <button onclick="voltar()" class="botao-bonito">sair</button>
     </div>
      
    </div>
   </div>


    
   <div id="tela-quest" class="tela">
    <title>Quiz_v1</title>
     
  <div class="titulo-quiz"> <h1>Quiz-v1</h1></div>
    <div id="div-button-comecar">
      <button onclick="comecar()" id="botao-comecar">Começar</button>
    </div>
   <div>
    <div id="tela-enunciado" class="separacao">
      <p id="num_alt"> Questão: 0 </p>
      <p id="acertos">acertos: 0</p>
      
   <div id ="div-pergunta"><h2 id="texto_pergunta">O Enunciado vai fica aqui!</h2></div>
   </div>

    <div id="tela-alts" class="separacao">
       <label>
      <div class="div-alts"><input type="checkbox" id="alt1" class="alt" value="0"><span id="alt1c">alternativa.1</span></div><br>
       </label>

       <label>
      <div class="div-alts"><input type="checkbox" id="alt2" class="alt" value="1"><span id="alt2c">alternativa.2</span></div><br>
       </label>

       <label>
      <div class="div-alts"><input type="checkbox" id="alt3" class="alt" value="2"><span id="alt3c">alternativa.3</span></div><br>
       </label>

       <label>
      <div class="div-alts"><input type="checkbox" id="alt4" class="alt" value="3"><span id="alt4c">alternativa.4</span></div><br>
       </label>
     
    </div>
   
 
    <div id="div-down" class="separacao">
      <div>
      <button class="botao-bonito" onclick="mostrar_quest()">proxima</button>
      </div>
     
      <div>
      <button class="botao-bonito" onclick="voltar()">Sair</button>
      </div>
    </div>
     
  </div>
    
 </div>
</body>

<script src="index.js">
</script>
</html>
