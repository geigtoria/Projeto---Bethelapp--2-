import { Router } from 'express';
import { z } from 'zod';
const avisoRouter = Router();

import { findAllAvisos, createAviso, updateAviso, removeAviso, marcaLidoAviso } from '../repositories/avisosRepository.js';
import { requireConselho } from '../middleware/auth-middleware.js';

// Listar todos os avisos
avisoRouter.get('/avisos', async (req, res) => {
  try {
    const avisos = await findAllAvisos(req.userId);
    res.json(avisos.map(x => x.dataValues));
  } catch (error) {
    console.error('Erro ao listar avisos:', error);
    res.status(500).json({ mensagem: 'Erro interno ao listar avisos.' });
  }
});

// Obter aviso por ID
const zParamsId = z.object({
  id: z.string().transform((val) => parseInt(val, 10))
}, "Parâmetros inválidos");

avisoRouter.get('/avisos/:id', async (req, res) => {
  try {
    var parsedParams = zParamsId.safeParse(req.params);
    if (!parsedParams.success) {
      return res.status(400).json({
        mensagem: parsedParams.error.issues.map(e => e.message).join(", ")
      });
    }

    const aviso = await findAvisoById(parsedParams.data.id);

    if (!aviso) return res.status(404).json({ mensagem: 'Aviso não encontrado.' });

    res.json(aviso);
  } catch (error) {
    console.error('Erro ao buscar aviso:', error);
    res.status(500).json({ mensagem: 'Erro interno ao buscar aviso.' });
  }
});

const avisoSchema = z.object({
  titulo: z.string().min(1, "Título é obrigatório."),
  descricao: z.string().min(1, "Descrição é obrigatória."),
  usuario_id: z.int32().optional()
}, "Dados do aviso inválidos");

avisoRouter.post('/avisos/', requireConselho, async (req, res) => {
  try {
    const parsedData = avisoSchema.safeParse(req.body);
    if (!parsedData.success) {
      return res.status(400).json({
        mensagem: parsedData.error.issues.map(e => e.message).join(", ")
      });
    }

    const { titulo, descricao, usuario_id } = parsedData.data;

    const novoAviso = await createAviso({ titulo, descricao, usuario_id });
    res.status(201).json(novoAviso);
  } catch (error) {
    console.error('Erro ao criar aviso:', error);
    res.status(500).json({ mensagem: 'Erro interno ao criar aviso.' });
  }
});

avisoRouter.post('/avisos/:id/marcar-lido', async (req, res) => {
  try {
    const parsedParams = zParamsId.safeParse(req.params);
    if (!parsedParams.success) {
      return res.status(400).json({
        mensagem: parsedParams.error.issues.map(e => e.message).join(", ")
      });
    }

    var aviso = await marcaLidoAviso(parsedParams.data.id, req.userId);
    if (!aviso) {
      return res.status(400).json({ mensagem: 'Não é possível realizar a leitura do aviso' });
    }

    return res.status(204).send();
  } catch (error) {
    console.error('Erro ao atualizar aviso:', error);
    res.status(500).json({ mensagem: 'Erro interno ao atualizar aviso.' });
  }
})

// Atualizar aviso
avisoRouter.put('/avisos/:id', requireConselho, async (req, res) => {
  try {
    const parsedParams = zParamsId.safeParse(req.params);
    if (!parsedParams.success) {
      return res.status(400).json({
        mensagem: parsedParams.error.issues.map(e => e.message).join(", ")
      });
    }

    const parsedData = avisoSchema.safeParse(req.body);
    if (!parsedData.success) {
      return res.status(400).json({
        mensagem: parsedData.error.issues.map(e => e.message).join(", ")
      });
    }

    const avisoAtualizado = await updateAviso(id, parsedData.data);
    if (!avisoAtualizado) return res.status(404).json({ mensagem: 'Aviso não encontrado.' });

    res.json(avisoAtualizado);
  } catch (error) {
    console.error('Erro ao atualizar aviso:', error);
    res.status(500).json({ mensagem: 'Erro interno ao atualizar aviso.' });
  }
});

// Deletar aviso
avisoRouter.delete('/avisos/:id', requireConselho, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const removido = await removeAviso(id);
    if (!removido) return res.status(404).json({ mensagem: 'Aviso não encontrado.' });

    res.status(204).send();
  } catch (error) {
    console.error('Erro ao deletar aviso:', error);
    res.status(500).json({ mensagem: 'Erro interno ao deletar aviso.' });
  }
});

export default avisoRouter;
