class ControleRemoto{
    constructor(tv){
        this.tv = tv;
        this.volume = 0;
    }
     //método de instância
    aumentarVolume(){
        this.volume += 2
    }
    
    diminuirVolume(){
        this.volume -= 2
    }
    //método estatico
    static trocaPilha(){
        console.log('Neymar')
    }
    
}

const controle = new ControleRemoto('Samsung')
controle.aumentarVolume();
controle.aumentarVolume();
controle.aumentarVolume();
console.log(controle)

ControleRemoto.trocaPilha();