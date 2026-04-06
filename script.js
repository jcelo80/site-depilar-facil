function mostrarBoasVindas() {
  let hora = new Date().getHours();
  let mensagem = "";

  if (hora < 12) {
    mensagem = "☀️ Bom dia! Seja bem-vindo(a) à Depilar Fácil!";
  } else if (hora < 18) {
    mensagem = "🌤️ Boa tarde! Aproveite nossos serviços!";
  } else {
    mensagem = "🌙 Boa noite! Cuide da sua beleza com a gente!";
  }

  document.getElementById("boasVindas").innerText = mensagem;
}

// Executa automaticamente ao carregar o site
mostrarBoasVindas();