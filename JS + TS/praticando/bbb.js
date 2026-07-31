/*const minuto = 60;

if(minuto > 60){
    console.log('Valor Especial')
} else{
    console.log('Valor Padrão')
}*/

const idade = 6;

/*if(idade > 5 && idade < 7){
    console.log('Infantil A');
} else if(idade > 8 && idade < 11){
    console.log('Infantil B'); 
} else if(idade > 12 && idade < 13){
    console.log('Juvenil A');
} else if(idade > 14 && idade < 17){
    console.log('Juvenil B');
} else if(idade >= 18){
    console.log('Adulto');
}*/

const usuario = 'Visitante';
const senha = 9999;

/*if(usuario === 'Admin' && senha === 1234){
    console.log('Acesso Total');
} else if(usuario === 'Visitante' && senha === 9999){
    console.log('Acesso limitado');
} else{
    console.log('Dados invalidos');
}*/


const temCarteira = false;
const estaAlcoolizado = false;
const temSono = false;

/*if(temCarteira === true && !estaAlcoolizado && !temSono){
    console.log('Voçê pode dirigir')
} else if(estaAlcoolizado === true){
    console.log('Voçê bebeu')
} else if(temSono === true){
    console.log('Voçê Esta com sono')
} else if(!temCarteira){
    console.log('Voçê não tem carteira')
}*/

const valorCompra = 600;


if(valorCompra > 500 ){
    let resultado = valorCompra * 0.80;
    console.log(`O desconto foi de 20%, eo valor ficou de ${resultado}`)
} else if(valorCompra > 200 && valorCompra < 500){
    let resultado = valorCompra * 0.90;
    console.log(`O desconto foi de 10%, eo valor ficou de ${resultado}`)
} else if(valorCompra < 200){
    console.log('Nenhum desconto aplicado')
}

