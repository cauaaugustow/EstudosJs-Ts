function random(min, max){
    min *= 1000
    max *= 1000
    const r = Math.random() * (max-min) + min;
    return Math.floor(r);
}

function esperaAi(msg, tempo){
    return new Promise((resolve, reject)=>{
        if(typeof msg !== 'string') reject('BAD VALUE')
        setTimeout(()=>{
        resolve(msg);
    },tempo)
    })
}

const promises = [
    'Primeiro valor',
    esperaAi('Primise 1', 3000),
    esperaAi('Primise 2', 500),
    esperaAi('Primise 1', 1000),
    'Outro valor'
];

Promise.all(promises)
.then(function(valor){
    console.log(valor)
})
.catch(function(erro){
    console.log(erro)
});