import sequelize from '../config/database.js';
import { AvisoLidoModel, AvisoModel } from '../models/aviso.js';
import Usuario from '../models/user.js';

// Cria um novo aviso
export async function createAviso({ titulo, descricao, usuario_id }) {  // receber um objeto
  try {
    const aviso = await AvisoModel.create({
      titulo,
      descricao,
      usuario_id
    });
    return aviso;
  } catch (error) {
    console.error('Erro ao criar aviso:', error);
    throw error;
  }
}

// Atualiza um aviso existente por ID
export async function updateAviso(id, { titulo, descricao }) {
  try {
    var rs = await AvisoModel.update(id, { titulo, descricao });

    return rs[0] > 0;
  } catch (error) {
    console.error('Erro ao atualizar aviso:', error);
    throw error;
  }
}

export async function marcaLidoAviso(id, usuarioId) {
  try {
    const aviso = await AvisoModel.findByPk(id, { attributes: [sequelize.literal('1')] });
    if (!aviso) {
      return false;
    }

    var rs = await AvisoLidoModel.findOne({
      where: { usuario_id: usuarioId, aviso_id: id },
      attributes: [sequelize.literal('1')]
    });
    if (rs)
      return false;

    await AvisoLidoModel.create({
      aviso_id: id,
      usuario_id: usuarioId
    });

    return true;
  } catch (error) {
    console.error('Erro ao atualizar aviso:', error);
    throw error;
  }
}

// Remove um aviso por ID
export async function removeAviso(id) {
  return (await AvisoModel.destroy(id)) > 0;
}

// Retorna todos os avisos
export function findAllAvisos(userId) {
  return AvisoModel.findAll({
    include: [
      {
        model: AvisoLidoModel,
        as: 'leitores',
        required: false,
        where: { usuario_id: userId },
        attributes: []
      }
    ],
    attributes: {
      include: [
        [sequelize.literal(`CASE WHEN COUNT("leitores"."id") > 0 THEN true ELSE false END`), 'lido']
      ]
    },
    group: ["Aviso.id"]
  });
}

export function findLastAviso() {
  return AvisoModel.findOne({
    order: [['createdAt', 'DESC']]
  });
}

export function countAvisos() {
  return AvisoModel.count();
}
