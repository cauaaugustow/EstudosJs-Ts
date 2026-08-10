const express = require('express');
const app = express();

// http: //facebook.com.br/profiles/5 -> UrlParams

// http: //facebook.com.br/profiles/12345?campanha=googleeads -> Query String

// profiles/12345?
// campanha=googleeads &
// nome_campanha=seila

app.use(express.urlencoded({extended: true}));

app.get('/', (req, res) => {
    res.send(`<form action= "/" method= "POST">
        Nome: <input type= "text" name= "nome">
        <button>Enviar</button>
        </form>`)
});

app.get('/testes', (req,res)=>{
    console.log(req.params)
    console.log(req.query)
    res.send(req.query)
})

app.get('/testes/:id_Usuarios', (req,res)=>{
    console.log(req.params)
    console.log(req.query)
    res.send(req.query)
})

app.post('/', (req, res)=>{
    res.send(`O que você me enviou foi ${req.body.nome}`)
})

app.listen(3000, () =>{
    console.log('Acessar http://localhost:3000')
    console.log('Servidor executando na porta 300')
});