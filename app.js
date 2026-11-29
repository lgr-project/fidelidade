function buscar(id) {
  const chave = (id || "").trim();
  return clientes.find(cliente => cliente.id === chave);
}

const form = document.querySelector("form");
if (form) {
  const campo = form.elements.id;
  const erro = document.querySelector("#error");
  campo.addEventListener("input", () => {
    erro.textContent = "";
    campo.removeAttribute("aria-invalid");
  });
  form.addEventListener("submit", evento => {
    if (!buscar(campo.value)) {
      evento.preventDefault();
      erro.textContent = "ID não encontrado. Confira o código.";
      campo.setAttribute("aria-invalid", "true");
      campo.focus();
    }
  });
} else {
  const cliente = buscar(new URLSearchParams(location.search).get("id"));
  if (!cliente) {
    location.replace("index.html");
  } else {
    document.querySelector("#nome").textContent = cliente.nome;
    document.querySelector("#codigo").textContent = "ID " + cliente.id;
    const total = Math.max(0, Math.min(10, parseInt(cliente.compras, 10) || 0));
    document.querySelector("#saldo").textContent = total + " de 10 compras";
    const grade = document.querySelector(".grid");
    for (let numero = 1; numero <= 10; numero++) {
      const selo = document.createElement("span");
      if (numero <= total) {
        selo.className = "feito";
        selo.textContent = "X";
      }
      grade.append(selo);
    }
  }
}
