const botao = document.querySelector("#btn-acao");
const paragrafo = document.querySelector("#mensagem");
let cliques = 0;

botao.addEventListener("click", () => {
  cliques++;
  paragrafo.textContent = `Você clicou ${cliques} vez(es) no botão!`;
});