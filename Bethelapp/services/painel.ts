import api from "./api";
import { Evento } from "./eventos";

export interface PainelInfo {
  totais: {
    avisos: number;
    eventos: number;
  }, 
  ultimoEvento: Evento | null,
  ultimoAviso: {
    id: number;
    titulo: string;
    descricao: string;
    data: string;
  }
}

export async function fetchPainelInfo() {
  try {
    const rs = await api.get('/painel');

    return rs.data as PainelInfo;
  } catch (error) {
    throw new Error('Erro ao carregar informações do painel.');
  }
}