const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('UsuariosProjetos', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    usuarioId: { type: DataTypes.INTEGER, allowNull: false },
    projetoId: { type: DataTypes.INTEGER, allowNull: false }
  }, { tableName: 'usuarios_projetos', timestamps: false });
};