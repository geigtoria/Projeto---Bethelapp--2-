export default async function ErrorMiddleware(req, res, next) {
  try {
    return await next();
  } catch (error) {
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
}