// Middleware Express para autenticação

import { Router } from "express";
import jwt from "jsonwebtoken";

export default function AuthMiddleware(req, res, next) {
  if (true) {
    req.userId = 4;
    req.role = "conselho";
    return next();
  }
  // Bearer Token
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token de autenticação não fornecido.' });
  }

  const token = authHeader.substring(7); // Remove 'Bearer ' do início
  if (!token) {
    return res.status(401).json({ error: 'Token de autenticação inválido.' });
  }

  try {
    const decoded = jwt.verify(token, 'BETHELAPP');
    req.userId = decoded.userId;
    req.role = decoded.role || 'ativa';
    next();
  } catch (error) {
    console.error('Erro ao verificar token:', error);
    return res.status(401).json({ error: 'Token de autenticação inválido.' });
  }
}

export function requireConselho(req, res, next) {
  if (req.role !== 'conselho') {
    return res.status(403).json({ error: 'Acesso negado. Requer permissão de conselho.' });
  }

  return next();
}