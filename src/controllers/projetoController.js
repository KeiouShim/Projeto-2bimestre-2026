const { Projeto, Usuario } = require('../models');

module.exports = {
  async list(req, res) {
    const dados = await Projeto.findAll();
    return res.json(dados);
  },
  async get(req, res) {
    const dado = await Projeto.findByPk(req.params.id);
    if (!dado) return res.status(404).json({ error: 'Disciplina não encontrada' });
    return res.json(dado);
  },
  async create(req, res) {
    const novo = await Projeto.create(req.body);
    return res.status(201).json(novo);
  },
  async update(req, res) {
    const dado = await Projeto.findByPk(req.params.id);
    if (!dado) return res.status(404).json({ error: 'Disciplina não encontrada' });
    await dado.update(req.body);
    return res.json(dado);
  },
  async delete(req, res) {
    const dado = await Projeto.findByPk(req.params.id);
    if (!dado) return res.status(404).json({ error: 'Disciplina não encontrada' });
    await dado.destroy();
    return res.json({ message: 'Removida com sucesso' });
  },

  // Métodos adicionais para a tabela pivô (Matricular Aluno em Disciplina)
  async matricular(req, res) {
    const disciplina = await Projeto.findByPk(req.params.id);
    const aluno = await Usuario.findByPk(req.body.usuarioId);
    if (!disciplina || !aluno) return res.status(404).json({ error: 'Disciplina ou Aluno inválido' });

    await disciplina.addUsuario(aluno);
    return res.status(201).json({ message: 'Aluno matriculado com sucesso na disciplina' });
  }
};