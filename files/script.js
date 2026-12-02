const botaoTema = document.getElementById("botao-tema");
const botaoMensagem = document.getElementById("botao-mensagem");
const mensagem = document.getElementById("mensagem");

// Atualiza o texto do botão conforme o tema atual
function atualizarTextoBotao() {
  if (document.body.classList.contains("escuro")) {
    botaoTema.textContent = "☀️ Modo claro";
  } else {
    botaoTema.textContent = "🌙 Modo escuro";
  }
}

// Se o usuário já escolheu escuro antes, aplica ao abrir a página
if (localStorage.getItem("tema") === "escuro") {
  document.body.classList.add("escuro");
}
atualizarTextoBotao();

// Alterna entre claro e escuro ao clicar
botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("escuro");

  const temaAtual = document.body.classList.contains("escuro") ? "escuro" : "claro";
  localStorage.setItem("tema", temaAtual); // guarda a escolha
  atualizarTextoBotao();
});

// Botão que mostra uma mensagem
botaoMensagem.addEventListener("click", function () {
  mensagem.textContent = "Você clicou no botão! 🎉";
});
