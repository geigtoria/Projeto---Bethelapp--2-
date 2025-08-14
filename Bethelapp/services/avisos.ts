import api from './api'; // ou caminho que você usa para instância do axios

export type Aviso = {
  id: number;
  titulo: string;
  descricao: string;
  lido: boolean;
};

export async function createAviso(data: { titulo: string; descricao: string }) {
  const res = await api.post('/avisos', data);
  return res.data; // garante que o CadastroAviso receba o aviso criado
}

export async function findAllAvisos(): Promise<Aviso[]> {
  const res = await api.get('/avisos');
  return res.data;
}

export async function marcarAvisoComoLido(id: number) {
  await api.put(`/avisos/${id}/lido`);
}
