
// (condição)  ? 'Valor para verdadeiro' : 'Valor para falso';

const pontuacaoUsuario = 10;
const nivelUsuario = pontuacaoUsuario >= 1000 ? 'Usuario Vip': 'usuario normal'; //Operação ternaria

const corUsuario = null;
const corPadrao = corUsuario || 'Preta';


console.log(nivelUsuario, corPadrao);


