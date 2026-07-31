/*
Entre 0 - 11
Entre 12 - 17 - Boa tarde
Entre 18 -23 - Boa noite 
*/
//If pode ser usado sozinho
// Sempre que utilizo as palavra else, preciso de um if antes
//Posso ter varios else ifs na checagem
//Só posso ter um else na checagem
//podemos usar condições sem else if, utilizando apenas if e else

//const hora = 25;

/*if(hora >= 0 && hora <= 11){
    console.log("Bom dia!")
}else if(hora >= 12 && hora <= 17){
    console.log("Boa tarde!")
}else if(hora >= 18 && hora <=23){
    console.log("Boa noite")
}else{
    console.log("Erro de compilação")
}*/

const tenhoGrana = false;

if(tenhoGrana){
    console.log('Vou sair de casa');
}else{
    console.log('Não vou sair de casa');
}