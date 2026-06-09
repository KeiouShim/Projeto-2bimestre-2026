const express = require('express');
const routes = require('./routes');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger/swagger.json');

const app = express();
app.use(express.json());

// Rota da documentação exigida
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(routes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor da faculdade rodando na porta ${PORT}`);
});