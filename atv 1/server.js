const express = require('express');
const fs = require("fs");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/usuarios/novo', (req, res) => {
    try {
        const { nome, email, senha} = req.body;
        console.log(`usuario novo criado: ${nome}, ${email}, ${senha}`);

        if (!nome || nome.length < 3) {
            return res.status(400).json({ error: 'informe o nome com três caracteres ou mais.' })
        }

        if (!email || !email.includes("@")) {
            return res.status(400).json({ error: `informe o email com "@" obrigatório`})
        }

        if (!senha || senha.length < 4) {
            return res.status(400).json({ error: `informe a senha com quatro caracteres ou mais`})
        }

        

        let usuarios = [];

        let usuario = {nome, email, senha};

         if (fs.existsSync("usuarios.json")) {
            usuarios = JSON.parse(fs.readFileSync(`usuarios.json`));
            usuarios.push(usuario);
            fs.writeFileSync(`usuarios.json`, JSON.stringify(usuarios), `utf8` )
         } else{
            usuarios.push(usuario);
            fs.writeFileSync(`usuarios.json`, JSON.stringify(usuarios), `utf8`)
         }
        res.status(200).json({ message: `usuario novo criado com sucesso!` });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro no servidor' });
    }
 });

app.listen(PORT, () => {
    console.log(`Servidor executando em http://localhost:${PORT}`);
});