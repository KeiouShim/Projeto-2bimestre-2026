const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

const authController = require('../controllers/authController');
const usuarioController = require('../controllers/usuarioController');
const projetoController = require('../controllers/projetoController');

// Rota Pública de Login da Faculdade
router.post('/login', authController.login);

// Proteção JWT para todas as rotas abaixo
router.use(authMiddleware);

// CRUD Usuários (Alunos/Professores)
router.get('/usuarios', usuarioController.list);
router.get('/usuarios/:id', usuarioController.get);
router.post('/usuarios', usuarioController.create);
router.put('/usuarios/:id', usuarioController.update);
router.delete('/usuarios/:id', usuarioController.delete);

// CRUD Projetos (Disciplinas)
router.get('/projetos', projetoController.list);
router.get('/projetos/:id', projetoController.get);
router.post('/projetos', projetoController.create);
router.put('/projetos/:id', projetoController.update);
router.delete('/projetos/:id', projetoController.delete);

// Rota de Relacionamento na tabela Pivô (Matrícula)
router.post('/projetos/:id/matricular', projetoController.matricular);

module.exports = router;