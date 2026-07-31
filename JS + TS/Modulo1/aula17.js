
//                  0         1       2      3
const alunos = [ 'João', 'Maria', 'Pedro', 'Ana' ];

const removido = alunos.shift(); //remove no começo
const removido2 = alunos.pop(); //remove no final

const novosAlunos1 = alunos.push('Gustavo');
const novosAlunos2 = alunos.push('Luiza');



// delete alunos[1] // deleta a entidade
//alunos.unshift('Luiza') // Adciona no Começo
//alunos.push('jonata') // Adiciona no fim
//alunos[0] = 'Eduardo' // altera
//alunos[alunos.length] = 'Marcos' // Adiciona no fim




console.log("Aula 17 - Exercício 1");
console.log(alunos.slice(0,-1));
console.log(`${removido} e ${removido2}, foram removidos da lista e dois novos alunos foram adicionados ${novosAlunos1} e ${novosAlunos2} `);
console.log(alunos);
console.log(`o tamanho da lista é: ${alunos.length}`);