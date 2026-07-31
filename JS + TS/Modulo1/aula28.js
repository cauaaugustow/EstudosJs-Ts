
function getDiaSemanaTexto(dia){
    let diaSemanaTexto
    switch(dia){
    case 0:
    diaSemanaTexto = 'Domingo';
     return diaSemanaTexto;
    case 1:
    diaSemanaTexto = 'Terça';
    return diaSemanaTexto;
    case 2:
    diaSemanaTexto = 'Quarta';
    return diaSemanaTexto;
    case 3:
    diaSemanaTexto = 'Quinta';
    return diaSemanaTexto;
    case 4:
    diaSemanaTexto = 'Sexta';
    return diaSemanaTexto;
    case 5:
    diaSemanaTexto = 'Sabado';
    return diaSemanaTexto;
    }


}

const data = new Date();
let dia = data.getDay() -1;
const diaSemanaTexto = getDiaSemanaTexto(dia);

console.log(dia, diaSemanaTexto);



/*switch(dia){
case 0:
    diaSemanTexto = 'Domingo';
    break;
case 1:
    diaSemanTexto = 'Terça';
    break;
case 2:
    diaSemanTexto = 'Quarta';
    break;
case 3:
    diaSemanTexto = 'Quinta';
    break;
case 4:
    diaSemanTexto = 'Sexta';
    break;
case 5:
    diaSemanTexto = 'Sabado';
    break;

}

console.log(diaSemanTexto)*/