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

esperaAi('Conexão com o BD', random(1,3))
.then(resposta => {
    console.log(resposta);
    return esperaAi('Busncando dados da base', random(1,3));
})
.then(resposta => {
    console.log(resposta)
    return esperaAi(222, random(1,3));
}).then(resposta =>{
    console.log(resposta)
}).then(()=>{
    console.log('Exibe os dados na tela')
})
.catch(e =>{
    console.log('ERRO:', e)
});