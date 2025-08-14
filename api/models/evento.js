import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Evento = sequelize.define('Evento', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  local: {
    type: DataTypes.STRING,
    allowNull: false
  },
  horario: {
    type: DataTypes.STRING,
    allowNull: false
  },
  data: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  traje: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

Evento.associate = (models) => {
  Evento.hasMany(models.Confirmacao, {
    foreignKey: 'evento_id',
    as: 'Confirmacoes',
  });

  Evento.hasMany(models.Confirmacao, {
    as: 'minhaConfirmacao',
    foreignKey: 'evento_id'
  });
}

export default Evento;
