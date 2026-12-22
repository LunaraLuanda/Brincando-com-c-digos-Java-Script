const metaDiaria = 3;
let blocosConcluidos = 4;

function avaliarDia(feitos, meta) {
  if (feitos >= meta) {
    return "Meta batida! Excelente constância.";
  } else {
    return "Quase lá! Continue no ritmo.";
  }
}

const resultado = avaliarDia(blocosConcluidos, metaDiaria);
console.log(resultado);