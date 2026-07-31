// IIFE -> Imediately Invoked Function Expression

(function(idade, peso, altura) { //paramentros
    const sobrenome =  'miranda';
    function criNome(nome){
        return nome + ' ' + sobrenome
    }

    function falaNome(){
        console.log(criNome('Luiz'));
    }

    falaNome();
    console.log(idade,peso,altura)

})(20,54,1.76); //argumentos


const nome = 'Qualquer coisa';