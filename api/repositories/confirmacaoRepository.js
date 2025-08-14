import Confirmacao from '../models/confirmacao.js';

export async function criarConfirmacao(usuario_id, evento_id) {
  // Verifica se já confirmou para evitar duplicidade
  const existente = await Confirmacao.findOne({ where: { usuario_id, evento_id } });
  if (existente) {
    throw new Error('Presença já confirmada');
  }
  return Confirmacao.create({ usuario_id, evento_id });
}

export async function contarConfirmacoes(evento_id) {
  return Confirmacao.count({ where: { evento_id } });
}

export async function jaConfirmou(usuario_id, evento_id) {
  const confirmacao = await Confirmacao.findOne({ where: { usuario_id, evento_id } });
  return !!confirmacao;
}