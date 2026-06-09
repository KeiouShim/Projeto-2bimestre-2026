const { DataTypes } = require ('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Perfil', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome: { type: DataTypes.STRING, allowNull: false } // Ex: 'Aluno', 'Professor'
  }, { tableName: 'perfis', timestamps: false });
};