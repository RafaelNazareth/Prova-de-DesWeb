// Variável global para rastrear o estado atual da página (false = Civil, true = Herói)
let sc_rafael_isHeroi = false;

/*
  Função sc_rafael_muda():
  Esta função é acionada pelo clique do botão "Transformar!". 
  Ela captura os elementos do DOM através de seus IDs e, utilizando uma estrutura condicional (if/else), 
  substitui as classes de estilo e os textos da página alternando entre os dados civis e os do Alter Ego.
*/
function sc_rafael_muda() {
  // Captura dos elementos do HTML que serão manipulados
  const body = document.getElementById("sc_rafael_body");
  const tituloNome = document.getElementById("sc_rafael_titulo_nome");
  const imgPerfil = document.getElementById("sc_rafael_img_perfil");
  const txtIdade = document.getElementById("sc_rafael_texto_idade");
  const txtHobby = document.getElementById("sc_rafael_texto_hobby");
  const txtComida = document.getElementById("sc_rafael_texto_comida");
  const txtDesc = document.getElementById("sc_rafael_texto_desc");
  const lblExtra1 = document.getElementById("sc_rafael_label_extra1");
  const txtExtra1 = document.getElementById("sc_rafael_texto_extra1");
  const lblExtra2 = document.getElementById("sc_rafael_label_extra2");
  const txtExtra2 = document.getElementById("sc_rafael_texto_extra2");
  const btn = document.getElementById("sc_rafael_btn_transformar");

  if (!sc_rafael_isHeroi) {
    // Manipulação do DOM: Aplicando a identidade do Herói
    body.className = "sc_rafael_tema_heroi";
    tituloNome.innerText = "Homem Aranha";
    imgPerfil.src = "imagens/Homem-Aranha.png";
    txtIdade.innerText = "19 anos";
    txtHobby.innerText = "Fotografia";
    txtComida.innerText = "panquecas de trigo";
    txtDesc.innerText =
      "Eu sou o herói que vigia os arranha-céus de Nova York, saltando entre os prédios e garantindo a segurança de quem está lá embaixo.";
    lblExtra1.innerText = "Desenho Favorito:";
    txtExtra1.innerText = "Homem Aranha";
    lblExtra2.innerText = "Profissão:";
    txtExtra2.innerText = "Herói";

    btn.innerText = "Voltar à Identidade Civil!";

    // Atualiza o estado
    sc_rafael_isHeroi = true;
  } else {
    // Manipulação do DOM: Revertendo para a identidade Civil
    body.className = "sc_rafael_tema_civil";
    tituloNome.innerText = "Rafael Henrique da Silva Nazareth";
    imgPerfil.src = "imagens/Perfil.png";
    txtIdade.innerText = "30 anos";
    txtHobby.innerText = "Brincar com meu filho e estar com amigos e família";
    txtComida.innerText = "Strogonoff";
    txtDesc.innerText =
      "Estudante de Análise e Desenvolvimento de Sistemas na FCMSCSP. Divido a vida entre a tecnologia, a família e campanhas de RPG.";

    lblExtra1.innerText = "Anime Favorito:";
    txtExtra1.innerText = "Sōsō no Furīren";
    lblExtra2.innerText = "Profissão:";
    txtExtra2.innerText = "Desenvolvedor Front-end / Educador de Informática";

    btn.innerText = "Transformar!";

    // Atualiza o estado
    sc_rafael_isHeroi = false;
  }
}
