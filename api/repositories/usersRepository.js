import bcrypt from 'bcrypt';
import Usuario from '../models/user.js';

// Cria um novo usuário
export async function createUser({ nome, cpf, cargo, senha, data_associacao, tipo_user }) {
  if (!senha) {
    throw new Error('Senha obrigatória para criar usuário');
  }

  const hashedSenha = await bcrypt.hash(senha, 10);

  try {
    const user = await Usuario.create({
      nome,
      cpf,
      cargo,
      senha: hashedSenha,
      data_associacao,
      tipo_user
    });
    return user;
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    throw error;
  }
}

// Atualiza um usuário existente
export async function updateUser(id, { nome, cpf, cargo, senha, data_associacao, tipo_user }) {
  try {
    const user = await Usuario.findByPk(id);
    if (!user) {
      return null;
    }

    let hashedSenha = user.senha;
    if (senha) {
      hashedSenha = await bcrypt.hash(senha, 10);
    }

    await user.update({
      nome,
      cpf,
      cargo,
      senha: hashedSenha,
      data_associacao,
      tipo_user
    });

    return user;
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    throw error;
  }
}

// Remove um usuário por ID
export async function removeUser(id) {
  try {
    const user = await Usuario.findByPk(id);
    if (!user) {
      return false;
    }

    await user.destroy();
    return true;
  } catch (error) {
    console.error('Erro ao remover usuário:', error);
    throw error;
  }
}

// Lista todos os usuários
export async function findAllUsers() {
  try {
    const users = await Usuario.findAll();
    return users;
  } catch (error) {
    console.error('Erro ao buscar usuários:', error);
    throw error;
  }
}

export async function findUserById(id) {
  try {
    const user = await Usuario.findByPk(id);
    return user;
  } catch (error) {
    console.error('Erro ao buscar usuário por ID:', error);
    throw error;
  }
}

// Faz login do usuário
export async function loginUser(cpf, senha) {
  try {
    const user = await Usuario.findOne({ where: { cpf } });
    if (!user) return null;

    const senhaCorreta = await bcrypt.compare(senha, user.senha);
    if (!senhaCorreta) return null;

    return user;
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    throw error;
  }
}

