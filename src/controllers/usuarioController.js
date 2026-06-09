const { Usuario } = require('../models');

module.exports = {
  async list(req, res) {
    const dados = await Usuario.findAll({ attributes: { exclude: ['senha'] } });
    return res.json(dados);
  },
  async get(req, res) {
    const dado = await Usuario.findByPk(req.params.id, { attributes: { exclude: ['senha'] } });
    if (!dado) return res.status(404).json({ error: 'Usuário não encontrado' });
    return res.json(dado);
  },
  async create(req, res) {
    try {
      const novo = await Usuario.create(req.body);
      novo.senha = undefined;
      return res.status(201).json(novo);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  },
  async update(req, res) {
    const dado = await Usuario.findByPk(req.params.id);
    if (!dado) return res.status(404).json({ error: 'Usuário não encontrado' });
    await dado.update(req.body);
    dado.senha = undefined;
    return res.json(dado);
  },
  async delete(req, res) {
    const dado = await Usuario.findByPk(req.params.id);
    if (!dado) return res.status(404).json({ error: 'Usuário não encontrado' });
    await dado.destroy();
    return res.json({ message: 'Removido com sucesso' });
  }
};