const alunos = [
  { nome: 'Ana', nota: 8.5 },
  { nome: 'Bruno', nota: 5.0 },
  { nome: 'Carla', nota: 6.0 },
  { nome: 'Diego', nota: 4.2 },
  { nome: 'Elena', nota: 7.8 },
  { nome: 'Felipe', nota: 6.5 },
  { nome: 'Gabriela', nota: 9.0 },
  { nome: 'Henrique', nota: 3.5 }
];

const alunosAprovados = (listaAlunos, notaMinima = 6) =>
  listaAlunos.filter(aluno => aluno.nota >= notaMinima);

console.log('Alunos aprovados (nota >= 6):');
console.log(alunosAprovados(alunos));
