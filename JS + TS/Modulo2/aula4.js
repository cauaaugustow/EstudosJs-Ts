const nome = 'Luiz Otavio';

function falaNome(){
    const nome = 'Otavio'
    console.log(nome)
}


//Escopo lexico: A função ela conhece o local onde foi declarado, tudo que ta declarado dentro dela, e dos vizinhos dela.

function usaFalaNome(){
    falaNome();
}

usaFalaNome();