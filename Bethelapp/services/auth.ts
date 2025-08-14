import { AxiosError } from "axios";
import api from "./api";

export interface UserLoginForm {
  cpf: string;
  senha: string;
}

export interface UserLoginResponse {
  token: string;
  usuario: UserResponse;
}

export interface UserResponse {
  id: number;
  nome: string;
  cpf: string;
  cargo: string;
  data_associacao: string;
  tipo_user: 'ativa' | 'conselho' | 'inativa';
  createdAt: string;
  updatedAt: string;
}

export default async function requestLogin(form: UserLoginForm) {
  if (!form.cpf?.trim() || !form.senha?.trim()) {
    throw new Error('CPF e senha são obrigatórios');
  }
  const cpfFormatado = form.cpf.replace(/\D/g, '').trim();
  try {
    return await api
      .post(`/authenticate/login`, {
        cpf: cpfFormatado.trim(),
        senha: form.senha.trim(),
      })
      .then(rs => rs.data as UserLoginResponse);
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response) {
        const msg = error.response.data.error || error.response.data.mensagem || 'Erro na API';
        throw new Error(`Erro ${error.response.status}: ${msg}`);
      } else if (error.request) {
        throw new Error('Servidor não respondeu. Verifique sua conexão.');
      } else {
        throw new Error('Erro desconhecido ao tentar fazer login.');
      }
    }
  }
}