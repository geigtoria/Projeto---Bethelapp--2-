import sequelize from '../config/database.js';
import Confirmacao from '../models/confirmacao.js';
import Evento from '../models/evento.js';

// Cria um novo evento (recebendo objeto com propriedades)
export async function createEvento({ titulo, data, local, horario, traje }) {
  try {
    const evento = await Evento.create({
      titulo,
      data,
      local,
      horario,
      traje
    });
    return evento;
  } catch (error) {
    console.error('Erro ao criar evento:', error);
    throw error;
  }
}

// Atualiza um evento existente por ID
export async function updateEvento(id, { titulo, data, local, horario, traje }) {
  try {
    const evento = await Evento.findByPk(id);
    if (!evento) {
      return null;
    }
    await evento.update({ titulo, data, local, horario, traje });
    return evento;
  } catch (error) {
    console.error('Erro ao atualizar evento:', error);
    throw error;
  }
}

// Remove um evento por ID
export async function removeEvento(id) {
  try {
    const evento = await Evento.findByPk(id);
    if (!evento) {
      return false;
    }
    await evento.destroy();
    return true;
  } catch (error) {
    console.error('Erro ao remover evento:', error);
    throw error;
  }
}

// Lista todos os eventos
export async function findAllEventos() {
  try {
    const eventos = await Evento.findAll();
    return eventos;
  } catch (error) {
    console.error('Erro ao buscar eventos:', error);
    throw error;
  }
}

export function findEventosAbout(userId) {
  return Evento.findAll({
    include: [
      {
        model: Confirmacao,
        as: 'Confirmacoes',
        attributes: [],
        required: false
      },
      {
        model: Confirmacao,
        as: 'minhaConfirmacao',
        required: false,
        where: { usuario_id: userId },
        attributes: []
      }
    ],
    attributes: {
      include: [
        [sequelize.fn('COUNT', sequelize.col('Confirmacoes.id')), 'totalConfirmados'],
        [sequelize.literal(`CASE WHEN COUNT("minhaConfirmacao"."id") > 0 THEN true ELSE false END`), 'confirmado']
      ]
    },
    group: ['Evento.id'],
    order: [['data', 'ASC']],
  });
}

// Busca evento por ID
export async function findEventoById(id) {
  try {
    const evento = await Evento.findByPk(id);
    return evento;
  } catch (error) {
    console.error('Erro ao buscar evento por ID:', error);
    throw error;
  }
}

export async function findLastEvento() {
  try {
    const evento = await Evento.findOne({
      order: [['createdAt', 'DESC']]
    });
    return evento;
  } catch (error) {
    console.error('Erro ao buscar último evento:', error);
    throw error;
  }
}

export async function countEventos() {
  try {
    const count = await Evento.count();
    return count;
  } catch (error) {
    console.error('Erro ao contar eventos:', error);
    throw error;
  }
}