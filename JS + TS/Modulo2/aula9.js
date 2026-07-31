// Função construtora -> objetos
// Função Fabrica -> objetos
// Fabrica -> criaPessoa
// Construtora -> Pessoa (new)

function Pessoa(nome,sobrenome){
    //Privadas
    const ID = 1234567;
    this.nome = nome;
    this.sobrenome = sobrenome;
    
    const metodoInterno = () =>{

    };

    // Atributos publicos e metodos publicos
    this.metodo = () =>{
        console.log(this.nome + ':Sou um método');
    };

}

const p1 = new Pessoa('Luiz', 'Otavio');
p1.metodo();

