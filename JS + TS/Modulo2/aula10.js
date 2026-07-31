const recursiva = (max) =>{
    if (max >= 10) return;
    max++;
    console.log(max);
    recursiva(max);
}

 
recursiva(-10)

//Função resursiva, é uma função que te chama de volta, como um while