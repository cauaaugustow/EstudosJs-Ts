
/*
function DiaSemana(semana){
    let diaDaSemana;
    switch(semana){
        case 0:
            diaDaSemana = 'Domingo';
            return diaDaSemana;
        case 1:
            diaDaSemana = 'Segunda';
            return diaDaSemana;
        case 2:
            diaDaSemana = 'Terça';
            return diaDaSemana;
        case 3:
            diaDaSemana = 'Quarta';
            return diaDaSemana;
        case 4:
            diaDaSemana = 'Quinta';
            return diaDaSemana;
        case 5:
            diaDaSemana = 'Sexta';
            return diaDaSemana;
        case 6:
            diaDaSemana = 'Sabado';
            return diaDaSemana;
        
    }
}

function mesDoAno(mes){
    let mesDoMes;
    switch(mes){
        case 1:
            mesDoMes = 'Janeiro';
            return mesDoMes;
        case 2:
            mesDoMes = 'Fevereiro';
            return mesDoMes;
        case 3:
            mesDoMes = 'Março';
            return mesDoMes;
        case 4:
            mesDoMes = 'Abril';
            return mesDoMes;
        case 5:
            mesDoMes = 'Maio';
            return mesDoMes;
        case 6:
            mesDoMes = 'Junho';
            return mesDoMes;
        case 7:
            mesDoMes = 'Julho';
            return mesDoMes;
        case 8:
            mesDoMes = 'Agosto';
            return mesDoMes;
        case 9:
            mesDoMes = 'Setembro';
            return mesDoMes;
        case 10:
            mesDoMes = 'Outubro';
            return mesDoMes;
        case 11:
            mesDoMes = 'Novembro';
            return mesDoMes;
        case 12:
            mesDoMes = 'Dezembro';
            return mesDoMes;
    }
}

const h1 = document.querySelector('.data');
const data = new Date();
const dia = data.getDate();
const semana = data.getDay();
const mes = data.getMonth() +1;
const diaDaSemana = DiaSemana(semana);
const mesDoMes = mesDoAno(mes);
const ano = data.getFullYear();
const hora = data.getHours();
const minutos = data.getMinutes();

h1.innerHTML = `${diaDaSemana}, dia ${dia} de ${mesDoMes}  de ${ano} ${hora}:${minutos}`;
*/

const h1 = document.querySelector('.data');
const data = new Date();


h1.innerHTML = data.toLocaleDateString('pt-BR',{dateStyle: 'full', timeStyle: 'full'});