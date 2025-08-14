export default function LogMiddleware(req, res, next) {
  const start = Date.now();

  console.log(`Request: ${req.method} ${req.originalUrl}`);
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`);
  });

  return next();
}