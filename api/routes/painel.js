import express from 'express';
import { findLastAviso, countAvisos } from '../repositories/avisosRepository.js';
import { findLastEvento, countEventos } from '../repositories/eventosRepository.js';
import { contarConfirmacoes, jaConfirmou } from '../repositories/confirmacaoRepository.js';

const painelRouter = express.Router();

/*
  Formato de Resposta: 
  {
      totais: {
        avisos: X,
        eventos: Y
      },
      ultimoEvento: {
        id: Z,
        nome: 'Nome do Evento',
        data: '2023-10-01T00:00:00Z',
        local: 'Local do Evento',
        confirmado: false
      },
      ultimoAviso: {
        id: A,
        titulo: 'Título do Aviso',
        descricao: 'Descrição do Aviso',
        data: '2023-10-01T00:00:00Z'
      }
  }
*/

painelRouter.get('/painel', async (req, res) => {
  var valores = await Promise.all([
    findLastAviso(),
    findLastEvento(),
    countAvisos(),
    countEventos()
  ]);

  valores = [valores[0]?.dataValues, valores[1]?.dataValues, valores[2], valores[3]];

  if (valores[1])
    Object.assign(valores[1], {
      confirmado: await jaConfirmou(req.userId, valores[1].id),
      totalConfirmados: await contarConfirmacoes(valores[1].id)
    });

  res.json({
    totais: {
      avisos: valores[2],
      eventos: valores[3]
    },
    ultimoEvento: valores[1],
    ultimoAviso: valores[0]
  });
});

export default painelRouter;