const verdadeira = true;

//let tem escopo de bloco {..... bloco}
//var só tem escopo de função

let nome = 'Luiza'
var nome2 =  'Luiza'


if(verdadeira){
    let nome = 'Otavio';
    console.log(nome, nome2)
}