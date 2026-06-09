const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false
  }
);

const Perfil = require('./perfil')(sequelize);
const Usuario = require('./usuario')(sequelize);
const Projeto = require('./projeto')(sequelize);
const UsuariosProjetos = require('./usuariosProjetos')(sequelize);

// Relacionamentos
Perfil.hasMany(Usuario, { foreignKey: 'perfilId' });
Usuario.belongsTo(Perfil, { foreignKey: 'perfilId' });

Usuario.belongsToMany(Projeto, { through: UsuariosProjetos, foreignKey: 'usuarioId' });
Projeto.belongsToMany(Usuario, { through: UsuariosProjetos, foreignKey: 'projetoId' });

module.exports = { sequelize, Perfil, Usuario, Projeto, UsuariosProjetos };