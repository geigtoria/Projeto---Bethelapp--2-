import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Usuario from './user.js';
import Evento from './evento.js';

const Confirmacao = sequelize.define('Confirmacao', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Usuario, // nome da tabela referenciada
      key: 'id',
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  },
  evento_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Evento, // nome da tabela referenciada
      key: 'id',
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  },
}, {
  tableName: 'Confirmacoes',
  timestamps: true,
});

// Define associations
Confirmacao.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
Confirmacao.belongsTo(Evento, { foreignKey: 'evento_id', as: 'evento' });

export default Confirmacao;