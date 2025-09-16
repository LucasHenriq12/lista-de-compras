const lista = document.getElementById("lista");
const input = document.getElementById("itemInput");
const btnAdd = document.getElementById("btnAdd");

btnAdd.addEventListener("click", adicionarItem);

function adicionarItem() {
  if (input.value.trim() === "") {
    alert("Digite um item válido!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = input.value;

  const remover = document.createElement("span");
  remover.textContent = "❌";
  remover.onclick = function() {
    lista.removeChild(li);
  };

  li.appendChild(remover);
  lista.appendChild(li);
  input.value = "";
}
