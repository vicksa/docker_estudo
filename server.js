const express = require('express'); //importa express
const app = express(); //ativa express

app.get('/',(req,res) => {
res.send('<h1>API rodando em Docker no Linux</h1>');
});
app.listen(3000, () => console.log('Servidor na porta 3000'));
