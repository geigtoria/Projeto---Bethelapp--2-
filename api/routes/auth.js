import { Router } from "express";
import z from "zod";
import jwt from "jsonwebtoken";
import { loginUser } from "../repositories/usersRepository.js";
const authRouter = Router();

const authForm = z.object({
  cpf: z.string()
    .min(11, "CPF deve ter pelo menos 11 caracteres")
    .max(11, "CPF deve ter no máximo 11 caracteres")
    .regex(/^\d{11}$/, "CPF deve conter apenas números"),
  senha: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
}, "Dados de autenticação inválidos");

authRouter.post("/authenticate/login", async (req, res) => {
  const parsedData = authForm.safeParse(req.body);
  if (!parsedData.success) {
    return res.status(400).json({
      error: parsedData.error.issues.map(e => e.message).join(", "),
    });
  }

  const loggedUser = await loginUser(parsedData.data.cpf, parsedData.data.senha);
  if (!loggedUser)
    return res.status(404).json({ error: 'Usuário não encontrado ou credenciais inválidas.' });

  const { senha: _, ...usuarioSemSenha } = loggedUser.dataValues;

  jwt.sign({ userId: usuarioSemSenha.id }, 'BETHELAPP', { expiresIn: '1h' }, (err, token) => {
    if (err) {
      console.error('Erro ao gerar token:', err);
      return res.status(500).json({ error: 'Erro interno ao gerar token.' });
    }

    res.status(200).json({ token, usuario: usuarioSemSenha });
  });
});

export default authRouter;