function meuFormulario(){
    const form = document.querySelector('.form');
    const resultado = document.querySelector('.resultado');
    const pessoas =[];

    function formEvent(evento){
        evento.preventDefault();

        const nome = document.querySelector('.nome');
        const idade = document.querySelector('.idade');
        const cidade = document.querySelector('.cidade');
        const altura = document.querySelector('.altura');
        const peso = document.querySelector('.peso');

        pessoas.push({
            nome: nome.value ,
            idade: idade.value,
            cidade: cidade.value,
            altura: altura.value,
            peso: peso.value
        });

        console.log(pessoas);
        resultado.innerHTML = `${nome.value} ${idade.value} ${cidade.value} ${altura.value} ${peso.value} `;

    }
    form.addEventListener('submit',formEvent);



}

meuFormulario();