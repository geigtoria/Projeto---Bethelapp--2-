import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cpf: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  cargo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  senha: {
    type: DataTypes.STRING,
    allowNull: false
  },
  data_associacao: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  tipo_user: {
    type: DataTypes.ENUM('conselho', 'ativo', 'inativo'),
    allowNull: false
  }
});

Usuario.associate = (models) => {
  Usuario.hasMany(models.Confirmacao, {
    foreignKey: 'usuario_id',
    as: 'confirmacoes'
  });
  Usuario.hasMany(models.Aviso, {
    foreignKey: 'usuario_id',
    as: 'avisos'
  });
  Usuario.hasMany(models.AvisoLido, {
    foreignKey: 'usuario_id',
    as: 'avisosLidos'
  });
}

export default Usuario;
