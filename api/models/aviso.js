import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Usuario from './user.js';

export const AvisoModel = sequelize.define('Aviso', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descricao: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Usuario, // Atenção aqui também (veja abaixo)
      key: 'id'
    }
  }
});

export const AvisoLidoModel = sequelize.define('AvisoLido', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  aviso_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: AvisoModel, // Atenção aqui também (veja abaixo)
      key: 'id'
    }
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Usuario, // Atenção aqui também (veja abaixo)
      key: 'id'
    }
  }
})

AvisoModel.associate = (models) => {
  AvisoModel.belongsTo(models.Usuario, {
    foreignKey: 'usuario_id',
    as: 'criador'
  });
  
  AvisoModel.hasMany(models.AvisoLido, {
    foreignKey: 'aviso_id',
    as: 'leitores'
  });
}

AvisoLidoModel.associate = (models) => {
  AvisoLidoModel.belongsTo(models.Usuario, {
    foreignKey: 'usuario_id',
    as: 'leitor'
  });
  AvisoLidoModel.belongsTo(models.Aviso, {
    foreignKey: 'aviso_id',
    as: 'origem'
  });
}