function random(min= 0, max= 3){
    min *= 1000
    max *= 1000
    const r = Math.random() * (max-min) + min;
    return Math.floor(r);
}

function esperaAi(msg, tempo){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
        if(typeof msg !== 'string'){
            reject('BAD VALUE')
            return;
        } 

        resolve(msg.toUpperCase() + '- Passei na promisse')
        return;
    },tempo)
    })
}
/*
esperaAi('Fase 1', random())
 .then(valor =>{
     console.log(valor);
     return esperaAi('fase 2', random())
    })
    .then(fase =>{
        console.log(fase)
        return esperaAi('Fase 3', random())
    })
    .then(fase =>{
        console.log(fase)
    })
    .then(fase =>{
        console.log('Terminamos a fase', fase)
    })
    .catch(e => console.log(e))
*/

async function executa() {
    try{
        const fase1 = await esperaAi('Fase 1', random())
        console.log(fase1)
        const fase2 = await esperaAi('fase 2', random())
        console.log(fase2)
        const fase3 = await esperaAi('Fase 3', random())
        console.log(fase3)

        console.log('terminamos a fase:', fase3)
    } catch(e){
        console.log(e)
    }
}

executa()
