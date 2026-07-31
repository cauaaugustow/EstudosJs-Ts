//const nums = [2, 7, 11, 15, 1, 8, 3];

// Resultado esperado: [[2, 7], [1, 8], [6, 3] <-- se o 6 existisse] 
// No caso acima: [[2, 7], [1, 8]]



/*const maiorNumero = (n1,n2) =>{
    if(n1 > n2){
        return n1
    } return n2
}
console.log(maiorNumero(21,32))*/

/*const numeroImpar = (n1) =>{
    if(n1 % 2 === 0){
        return 'é par'
    } return 'é impar'
}

console.log(numeroImpar(11))*/




/*for(let i = 1; i < 100; i++){
    if(i % 2 === 0){
        console.log(i)
    }
}*/

/*const arrayNotas = [9,3,4]
let soma = 0

for( let nota of arrayNotas){
    soma += nota
}

const media = soma / arrayNotas.length

console.log(media)*/
/*
const oi = 'marminio'

console.log(oi.length)

const nome = 'Cauã'

const textoInvertido = nome.split('').reverse().join('');

console.log(textoInvertido)*/

/*const palavra = 'Hoje esta um lindo dia'

const transformaPalavra = palavra.split(' ')

console.log(transformaPalavra.length)*/


/*const maiorValor = () =>{
    const numeros = [1,32,43,12,4,12,43]
    let menor = numeros[0]
    for(let i = 0; i < numeros.length; i++){
        if(numeros[i] < menor){
            menor = numeros[i]
        }
    }

    return menor
}

console.log(maiorValor())


const duplicado = () =>{
    const numeros = [1,2,3,3,4,5]
    const numerosRpetidos = [...new Set(numeros)]
    return numerosRpetidos
}

console.log(duplicado())*/

/*const fizzBuzz = () =>{
    for(let i = 1; i < 101; i++){
        if(i % 3 === 0) console.log(i,'Fizz') 
        if(i % 5 === 0) console.log(i,'Buzz')
        if(i % 3 === 0 && i % 5 === 0) console.log(i,'FizzBuzz') 
        if(i % 3 >= 1 && i % 5 >= 0) console.log(i)
    }
}

fizzBuzz()*/





/*const maiorValor = () =>{
    const numeros = [1,32,43,12,4,12,63]
    let maior = numeros[0]
    for(let i = 0; i < numeros.length; i++){
        if(numeros[i] > maior){
            maior = numeros[i] 
        }
    }

    return maior
    console.log(maiorValor())
}*/


/*function esperar(ms){
    return new Promise((resolve)=>{
        setTimeout(() => 
            resolve()
        , ms);
    })

}
esperar(2000)

async function rodar() {
    console.log("Começou...");
    await esperar(1500);
    console.log("Passaram 1.5 segundos!");
}*/


/*function buscarPedido(id){
    return new Promise((resolve, reject)=>{
        setTimeout(()=> {
         if(id > 0){
            resolve({id: id, prato: 'Pizza'})
        } else{
            reject('Id Invalido')
        }
        },1000)
    })
}

async function processarPedido() {
    console.log('Procurando...')

    try{
        const resultado = await buscarPedido(0)
        console.log(resultado)
    } catch (erro){
        console.log('Não foi possivel encontrar o Id')
    }
}

processarPedido()
*/
/*
function autenticar(){
    return new Promise((resolve, reject)=>{
        const sucesso = true  
        setTimeout(()=>{
            if(sucesso){
                resolve('Usuario Logado com sucesso')
            } else{
                reject("Erro ao encontrar o usuario")
            }
        },1500)
    })
}

function pegarPerfil(id){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(id > 0){
                resolve({id: id, nome: 'João'})
            } else{
                reject('Error ao encontrar o perfil')
            }
        },1500)
    })
}

async function buscarUsuario() {
    console.log('Autenticando.......')
    try{
        const usuario = await autenticar()
        console.log(usuario)

        const perfil = await pegarPerfil(1)
        console.log(perfil)
    }catch(erro){
        console.log('Erro na operação: ',erro)
    }
}

buscarUsuario()

*/

// Checkout de e-commerce

/*
1. Fazer Checkout
problemas:

- Itens repetidos
-


tratamento de erros
*/


/*
const listaRepetida = () =>{
    const lista = ['a1', 'a2', 'a3', 'a2']
    const legal = true
    for(let i = 0; i < lista.length ; i++){
        if(lista[i] === igual){
            return false
        }
    }

    return true
}

console.log(listaRepetida())
*/