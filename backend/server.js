// Importa o módulo 'express', que é o framework de aplicação web para Node.js.
const express = require('express');
// Importa o módulo 'cors', que permite que o servidor aceite requisições de diferentes origens (domínios).
const cors = require('cors');

// Cria uma instância do aplicativo Express.
const app = express();
// Define a porta em que o servidor irá escutar.
const PORT = 3001;

// Configura o Express para analisar requisições com corpo no formato JSON.
// Isso é necessário para ler os dados enviados no corpo da requisição POST.
app.use(express.json());
// Habilita o CORS para todas as rotas da aplicação, permitindo acesso de outros domínios.
app.use(cors());

// Objeto que funciona como uma tabela de preços, mapeando tipos de transporte a seus custos por quilômetro.
const precos = {
  bicicleta: 0.75, // Preço por km para bicicleta.
  carro: 0.25,     // Preço por km para carro.
  drone: 1.00      // Preço por km para drone.
};


app.post('/calcularfrete', (req, res) => {
    const { distancia, tipoTransporte} = req.body;
    if (distancia === undefined || tipoTransporte === undefined) {
        return res.status(400).json({error: 'Distancia e tipo de transporte são obrigatorios'})
 }

 const precoPorKm = precos[tipoTransporte.toLowerCase()];
 if (precoPorKm === undefined) {
    return res.status(400).json({error: 'tipo de trasnporte inválido'})
 }
 const valorTotal = distancia * precoPorKm;

 res.json({ valorTotal: valorTotal.toFixed(2)});
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})