
/*const tresHoras = 60 * 60 * 3 * 1000;
const umDia = 60 * 60 * 24 * 1000;
const data = new Date(0 + tresHoras + umDia); //01/01/1970 Timestamp unix ou epoca unix*/
// o mês começa com 0 e vai até o 11
//const data = new Date(2026, 3);    // Ano, mês, dia, hora, minutos, segundos, milesegundos 
/*const data = new Date();              
console.log('Dia', data.getDate());
console.log('Mes', data.getMonth());
console.log('Ano', data.getFullYear());
console.log('Hora', data.getHours());
console.log('Min', data.getMinutes());
console.log('Seg', data.getSeconds());
console.log('ms', data.getMilliseconds());
console.log('Dia semana', data.getDay()); // 0 - Domingo, 6 - Sábado
console.log(data.toString());*/

function formatData(data){
    const dia = data.getDate();
    const mes = data.getMonth() + 1;
    const ano = data.getFullYear();
    const hora = data.getHours();
    const minuto = data.getMinutes();
    const segundos = data.getSeconds();

    return `${dia}`
}

const data = new Date();
const dataBrasil = formatData(data);
console.log(dataBrasil);