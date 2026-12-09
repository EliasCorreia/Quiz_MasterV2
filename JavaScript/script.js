const aluno = [
  { nome: "Ana Silva", notas: [16, 17, 16] },
  { nome: "Bruno Santos", notas: [12, 14, 14] },
  { nome: "Carla Ferreira", notas: [18, 20, 19] },
  { nome: "Diogo Oliveira", notas: [10, 11, 11] },
  { nome: "Eduarda Costa", notas: [14, 15, 15] },
  { nome: "Fábio Pereira", notas: [17, 16, 17] },
  { nome: "Gabriela Rodrigues", notas: [11, 13, 13] },
  { nome: "Hugo Martins", notas: [8, 10, 10] },
  { nome: "Inês Almeida", notas: [19, 19, 20] },
  { nome: "João Sousa", notas: [14, 14, 13] },
  { nome: "Kátia Fernandes", notas: [15, 16, 16] },
  { nome: "Luís Gonçalves", notas: [10, 12, 12] },
  { nome: "Mariana Gomes", notas: [18, 18, 17] },
  { nome: "Nuno Lopes", notas: [15, 13, 15] },
  { nome: "Olívia Marques", notas: [16, 18, 18] },
  { nome: "Pedro Alves", notas: [8, 9, 9] },
  { nome: "Quitéria Ribeiro", notas: [13, 13, 15] },
  { nome: "Rafael Pinto", notas: [16, 15, 16] },
  { nome: "Sofia Carvalho", notas: [19, 19, 18] },
  { nome: "Tiago Teixeira", notas: [12, 10, 13] },
  { nome: "Úrsula Moreira", notas: [13, 15, 14] },
  { nome: "Vasco Correia", notas: [16, 15, 17] },
  { nome: "Wanda Mendes", notas: [14, 16, 14] },
  { nome: "Xavier Nunes", notas: [9, 11, 11] },
  { nome: "Yara Soares", notas: [17, 17, 18] }
];


const mediaFinal = aluno.map(aluno =>{

  const soma = aluno.notas.reduce((acomulador,notas)=> acomulador + notas, 0);

  const media = (soma / aluno.notas.length).toFixed(1)

  return {
    nome: aluno.nome,
    notas: aluno.notas,
    mediaFinal: Number(media)

  };
});

console.log(mediaFinal)