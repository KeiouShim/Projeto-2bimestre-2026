const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Projeto', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome: { type: DataTypes.STRING, allowNull: false }, // Ex: 'Cálculo I', 'Estrutura de Dados'
    descricao: { type: DataTypes.STRING }
  }, { tableName: 'projetos', timestamps: false });
};