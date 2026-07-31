//                -5       -4        -3        -2        -1
//                 0        1         2         3         4
const nomes = [ 'Luiz', 'Maria', 'Joaquim', 'Mariana', 'Felipe' ]

// nomes.splice(indice, delete, elm1, elm2, elm3)
//pop

const removidos = nomes.splice(3, 1, 'luizx')
console.log(nomes, removidos)