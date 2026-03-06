const funcionarios = [
  { nome: "Ana", cargo: "Desenvolvedora", salario: 6000 },
  { nome: "Carlos", cargo: "Designer", salario: 4500 },
  { nome: "Beatriz", cargo: "Gerente de Projetos", salario: 8000 },
  { nome: "João", cargo: "Analista", salario: 3500 }
];

const lista = document.getElementById("lista-funcionarios");
const listaVip = document.getElementById("lista-vip");

funcionarios.forEach(funcionario => {
  const item = document.createElement("li");
  item.textContent = `${funcionario.nome} - ${funcionario.cargo} - R$ ${funcionario.salario}`;
  lista.appendChild(item);
});

funcionarios
  .filter(funcionario => funcionario.salario > 5000)
  .forEach(funcionario => {
    const item = document.createElement("li");
    item.textContent = `${funcionario.nome} - ${funcionario.cargo} - R$ ${funcionario.salario}`;
    listaVip.appendChild(item);
  });