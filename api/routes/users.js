// routes/users.js
import { Router } from 'express';
import z from 'zod';
import {
  findAllUsers,
  findUserById,
  createUser,
  updateUser,
  removeUser,
} from '../repositories/usersRepository.js';

const router = Router();
const isDev = process.env.NODE_ENV !== 'production';

/** Schemas */
const userBaseSchema = z.object({
  nome: z.string().min(1, 'nome é obrigatório'),
  cpf: z.string().regex(/^\d{11}$/, 'cpf deve conter 11 dígitos numéricos'),
  cargo: z.string().min(1, 'cargo é obrigatório'),
  senha: z.string().min(6, 'senha deve ter pelo menos 6 caracteres'),
  data_associacao: z.string().optional(), // ou z.coerce.date()
  tipo_user: z.enum(['conselho', 'ativo', 'inativo'], {
    errorMap: () => ({ message: 'tipo_user deve ser: conselho | ativo | inativo' }),
  }),
});

const userCreateSchema = userBaseSchema;
const userUpdateSchema = userBaseSchema.partial();

/** Helpers */
function parseIdOr400(req, res) {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    res.status(400).json({ message: 'ID inválido' });
    return null;
  }
  return id;
}

function sanitize(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  const clone = { ...obj };
  if (Object.prototype.hasOwnProperty.call(clone, 'senha')) {
    clone.senha = '***';
  }
  return clone;
}

function logError(ctx, req, error) {
  console.error(`[users:${ctx}]`, {
    method: req.method,
    path: req.originalUrl,
    params: req.params,
    query: req.query,
    body: sanitize(req.body),
    error: {
      name: error?.name,
      message: error?.message,
      code: error?.code,
      sql: error?.sql,
      errors: error?.errors?.map(e => ({
        message: e.message,
        path: e.path,
        value: e.value,
        validatorKey: e.validatorKey,
      })),
      stack: error?.stack,
    },
  });
}

function respondKnownSequelize(res, error, fallbackMsg) {
  if (error?.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      message: 'Violação de unicidade (provavelmente CPF já cadastrado).',
      issues: error.errors?.map(e => ({ path: e.path, message: e.message })),
    });
  }
  if (error?.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(409).json({
      message: 'Violação de chave estrangeira (há registros vinculados).',
      detail: isDev ? error?.message : undefined,
    });
  }
  if (error?.name === 'SequelizeValidationError') {
    return res.status(400).json({
      message: 'Falha de validação',
      issues: error.errors?.map(e => ({ path: e.path, message: e.message })),
    });
  }
  return res
    .status(500)
    .json({ message: fallbackMsg, detail: isDev ? error?.message : undefined });
}

/** GET /users */
router.get('/', async (req, res) => {
  try {
    const users = await findAllUsers();
    return res.json(users);
  } catch (error) {
    logError('GET_ALL', req, error);
    return respondKnownSequelize(res, error, 'Erro interno ao buscar usuários');
  }
});

/** GET /users/:id */
router.get('/:id', async (req, res) => {
  const id = parseIdOr400(req, res);
  if (id === null) return;

  try {
    const user = await findUserById(id);
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
    return res.json(user);
  } catch (error) {
    logError('GET_ONE', req, error);
    return respondKnownSequelize(res, error, 'Erro interno ao buscar usuário');
  }
});

/** POST /users */
router.post('/', async (req, res) => {
  const parsed = userCreateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: 'Dados inválidos',
      issues: parsed.error.issues.map(i => ({ path: i.path.join('.'), message: i.message })),
    });
  }

  const { nome, cpf, cargo, senha, data_associacao, tipo_user } = parsed.data;

  try {
    // Passe OBJETO para alinhar com o repository (evita senha undefined)
    const newUser = await createUser({ nome, cpf, cargo, senha, data_associacao, tipo_user });
    return res.status(201).json(newUser);
  } catch (error) {
    logError('CREATE', req, error);
    return respondKnownSequelize(res, error, 'Erro interno ao criar usuário');
  }
});

/** PUT /users/:id */
router.put('/:id', async (req, res) => {
  const id = parseIdOr400(req, res);
  if (id === null) return;

  const parsed = userUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: 'Dados inválidos',
      issues: parsed.error.issues.map(i => ({ path: i.path.join('.'), message: i.message })),
    });
  }

  try {
    const updatedUser = await updateUser(id, parsed.data);
    if (!updatedUser) return res.status(404).json({ message: 'Usuário não encontrado' });
    return res.json(updatedUser);
  } catch (error) {
    logError('UPDATE', req, error);
    return respondKnownSequelize(res, error, 'Erro interno ao atualizar usuário');
  }
});

/** DELETE /users/:id */
router.delete('/:id', async (req, res) => {
  const id = parseIdOr400(req, res);
  if (id === null) return;

  try {
    const removed = await removeUser(id);
    if (!removed) return res.status(404).json({ message: 'Usuário não encontrado' });
    return res.status(204).send();
  } catch (error) {
    logError('DELETE', req, error);
    return respondKnownSequelize(res, error, 'Erro interno ao remover usuário');
  }
});

export default router;
