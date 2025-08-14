import { Router } from 'express';
const router = Router();

import { criarConfirmacao, contarConfirmacoes } from '../repositories/confirmacaoRepository.js';

// Confirmar presença (POST /eventos/:id/confirmar)
router.post('/eventos/:id/confirmar', async (req, res) => {
  const evento_id = req.params.id;
  

  try {
    await criarConfirmacao(req.userId, evento_id);
    res.status(201).json({ mensagem: 'Presença confirmada com sucesso.' });
  } catch (error) {
    if (error.message === 'Presença já confirmada') {
      return res.status(409).json({ error: error.message });
    }

    console.error('Erro ao confirmar presença:', error);
    res.status(500).json({ error: 'Erro interno ao confirmar presença.' });
  }
});

// Obter total de confirmações para evento (GET /eventos/:id/confirmados)
router.get('/eventos/:id/confirmados', async (req, res) => {
  const evento_id = req.params.id;

  try {
    const total = await contarConfirmacoes(evento_id);
    res.json({ totalConfirmados: total });
  } catch (error) {
    console.error('Erro ao obter total de confirmações:', error);
    res.status(500).json({ error: 'Erro interno ao obter confirmações.' });
  }
});

export default router;
