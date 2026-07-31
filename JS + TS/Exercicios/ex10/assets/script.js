function criarHoraDosSegundos(segundos){
    const data = new Date(segundos * 1000)
    return data.toLocaleTimeString('pt-BR', {
        hour12: false,
        timeZone: 'UTC'
    });
}



const relogio = document.querySelector('.relogio');
const iniciar = document.querySelector('.iniciar');
const pausar = document.querySelector('.pausar');
const zerar = document.querySelector('.zerar');

let segundos = 0;
let timer;

function iniciarRelogio(){
        timer = setInterval(()=>{
        segundos++;
        relogio.classList.remove('cor-parar');
        relogio.innerHTML = criarHoraDosSegundos(segundos);
    }, 1000);// a função criarHoraDosSegundos(segundos) ela vai formatara hora minutos e segundos em formato de horario.
}

function pausarRelogio(){
    clearInterval(timer)
    criarCorVermelha()
    timer = null
}

function zerarRelogio(){
    clearInterval(timer);
    segundos = 0;
    relogio.classList.remove('cor-parar');
    relogio.innerHTML = '00:00:00'
}


function criarCorVermelha(){
    relogio.classList.add('cor-parar')
}


iniciar.addEventListener('click', function(e){
    iniciarRelogio();
})

pausar.addEventListener('click', function(e){
    pausarRelogio();
})

zerar.addEventListener('click', function(e){
    zerarRelogio();
})