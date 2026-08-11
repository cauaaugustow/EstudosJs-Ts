exports.paginaInical = (req, res) => {
    res.send(`<form action="/" method="POST">
        Nome: <input type="text" name="nome">
        <button>Enviar</button>
    </form>`);
};

exports.meuNome = (req, res) => {
    res.send(`<form action="/sobrenome" method="POST">
        Sobrenome: <input type="text" name="sobrenome">
        <button>Enviar</button>
    </form>`);
};

exports.trataPost = (req, res) => {
    const nome = req.body.nome;
    res.send(`Seu nome é: ${nome}`);
};

exports.sobreNome = (req, res) => {
    const sobrenome = req.body.sobrenome;
    res.send(`O seu sobrenome é: ${sobrenome}`);
};