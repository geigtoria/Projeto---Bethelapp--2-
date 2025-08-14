import { Router } from 'express';
const eventosRouter = Router();
import { object, string, date as _date, preprocess } from 'zod';

import {
  findEventosAbout,
  findEventoById,
  createEvento,
  updateEvento,
  removeEvento
} from '../repositories/eventosRepository.js';

// Listar todos os eventos
eventosRouter.get('/eventos', async (req, res) => {
  try {
    const eventos = await findEventosAbout(req.userId);
    res.json(eventos);
  } catch (error) {
    console.error('Erro ao listar eventos:', error);
    res.status(500).json({ mensagem: 'Erro interno ao listar eventos.' });
  }
});

// Obter evento por ID
eventosRouter.get('/eventos/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const evento = await findEventoById(id);
    if (!evento) return res.status(404).json({ mensagem: 'Evento não encontrado.' });
    res.json(evento);
  } catch (error) {
    console.error('Erro ao buscar evento:', error);
    res.status(500).json({ mensagem: 'Erro interno ao buscar evento.' });
  }
});

const eventoForm = object({
  titulo: string().min(1, "O título é obrigatório."),
  data: preprocess((val) => {
    if (typeof val === "string" || val instanceof String) {
      const parsedDate = new Date(val);
      if (!isNaN(parsedDate.getTime())) {
        return parsedDate;
      }
    }
    return val;
  }, _date().refine(date => date > new Date(), "A data deve ser futura.")),
  local: string().min(1, "O local é obrigatório."),
  horario: string()
    .regex(/\d{2}:\d{2}/g, "O horario não está em um formato reconhecido, use HH:MM!")
    .min(1, "O horário é obrigatório."),
  traje: string().min(2, "O traje é obrigatório.")
}, "O evento deve conter os campos obrigatórios: titulo, data, local, horario e traje.");

// Criar novo evento
eventosRouter.post('/eventos', async (req, res) => {
  try {
    const parsedData = eventoForm.safeParse(req.body);
    if (!parsedData.success) {
      return res.status(400).json({
        error: parsedData.error.issues.map(e => e.message).join(", "),
      });
    }

    const novoEvento = await createEvento(parsedData.data);
    res.status(201).json(novoEvento);
  } catch (error) {
    console.error('Erro ao criar evento:', error);
    res.status(500).json({ mensagem: 'Erro interno ao criar evento.' });
  }
});

// Atualizar evento
eventosRouter.put('/eventos/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { titulo, data, local, horario, traje } = req.body;

    const eventoAtualizado = await updateEvento(id, { titulo, data, local, horario, traje });
    if (!eventoAtualizado) return res.status(404).json({ mensagem: 'Evento não encontrado.' });

    res.json(eventoAtualizado);
  } catch (error) {
    console.error('Erro ao atualizar evento:', error);
    res.status(500).json({ mensagem: 'Erro interno ao atualizar evento.' });
  }
});

// Deletar evento
eventosRouter.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const removido = await removeEvento(id);
    if (!removido) return res.status(404).json({ mensagem: 'Evento não encontrado.' });

    res.status(204).send();
  } catch (error) {
    console.error('Erro ao deletar evento:', error);
    res.status(500).json({ mensagem: 'Erro interno ao deletar evento.' });
  }
});

export default eventosRouter;
