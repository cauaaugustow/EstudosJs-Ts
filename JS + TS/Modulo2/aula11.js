function* geradora1(){
    // Código qualquer
    yield 'Valor 1';
    // Código qualquer
    yield 'Valor 2';
    // Código qualquer
    yield 'Valor 3';
}

const g1 = geradora1();
console.log(g1.next().value);
console.log(g1.next().value);
console.log(g1.next().value);
console.log(g1.next().value);
console.log(g1.next());


function* geradora2(){
    let i = 0;

    while(true){
        yield i;
        i++
    }
}

function* geradora3(){
    let i = 0;

    while(true){
        yield i;
        i++
    }
}
let saldo = 0;

const g3 = geradora3();
const div = g3 + saldo;
console.log(g3.next().value)
console.log(g3.next().value)
console.log(g3.next().value)
console.log(g3.next().value)
console.log(g3.next().value)
