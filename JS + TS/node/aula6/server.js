const express = require('express');
const app = express();


//        CRIAR  LER  ATUALIZAR APAGAR
//CRUD => CREATE, READ, UPDATE, DELETE
//         POST    GET    PUT   DELETE

// http://meusite.com/ <= GET => Entregue a página
// http://meusite.com/sobre <= GET => Entregue a página /sobre
// http://meusite.com/contato <= GET => Entregue a página /contato

// Uma "Porta" se tiver alguma coisa estiver rodadando em determinada porta, ele não irá iniciar e vai da um erro de porta

app.get('/', (req, res) => {
    res.send(`<form action= "/" method= "POST">
        Nome: <input type= "text" name= "nome">
        <button>Enviar</button>
        </form>`)
});

app.get('/contato',(req, res) =>{
    res.send('oi contato')
})

app.post('/', (req, res)=>{
    res.send('Recebi o formulario')
})

app.listen(3000, () =>{
    console.log('Acessar http://localhost:3000')
    console.log('Servidor executando na porta 300')
});