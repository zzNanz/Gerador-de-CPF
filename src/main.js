import geraCpf from "./modules/GeraCPF";
import "./assets/css/style.css";

let btnGerarCpf = document.querySelector("#gerar-cpf");

btnGerarCpf.addEventListener("click", function() {
    const gera = new geraCpf();
    const cpfGerado = document.querySelector("#cpf-gerado");
    cpfGerado.innerHTML = gera.geraNovoCpf();
});

(function () {
  const gera = new geraCpf();
  const cpfGerado = document.querySelector("#cpf-gerado");
  cpfGerado.innerHTML = gera.geraNovoCpf();
})();


