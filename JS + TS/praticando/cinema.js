

const grupo = [
    { nome: "João", idade: 14, temEstudante: true },
    { nome: "Maria", idade: 22, temEstudante: false },
    { nome: "Carlos", idade: 12, temEstudante: true },
    { nome: "Ana", idade: 17, temEstudante: false }
];

const classificacaoFilme = 16; 
const precoIngresso = 40.00;
let temResponsalvel = true;
let descontoEstudante = 0;
let valorBruto = 0

console.log('----------Verificação de Maior idade-----------')
for(let i = 0; i < grupo.length; i++){
    if(grupo[i].idade >= 18){
        console.log(`${grupo[i].nome} é maior de idade`)
    }
}
console.log('----------Verificação de Classificação-----------')
for(let i = 0; i < grupo.length; i++){
    if(temResponsalvel === true){
        console.log(`${grupo[i].nome} pode entrar`)
    } else if(grupo[i].idade < classificacaoFilme){
        console.log(`${grupo[i].nome} so pode entrar com acompanhante`)
    }
}
console.log('----------Verificação da Carteira de estudante-----------')
for(let i = 0; i < grupo.length; i++){
    if(grupo[i].temEstudante === true || grupo[i].idade <= 12 ){
         descontoEstudante = precoIngresso * 0.5;
        console.log(`${grupo[i].nome}  vai pagar meia ${descontoEstudante}`)
        valorBruto += descontoEstudante;
    } else{
        console.log(`${grupo[i].nome} vai pagar inteira ${precoIngresso}`)
        valorBruto += precoIngresso
    }
}
 console.log('----------VALOR TOTAL-----------')
console.log(`R$${valorBruto}`)






