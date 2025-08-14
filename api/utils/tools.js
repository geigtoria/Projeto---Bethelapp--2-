import { networkInterfaces } from 'os';

// Função para pegar IP local da máquina

export function getLocalIp() {
  const interfaces = networkInterfaces();
  for (const iface in interfaces) {
    for (const alias of interfaces[iface]) {
      if (alias.family === 'IPv4' && !alias.internal) {
        return alias.address;
      }
    }
  }
  return 'localhost';
}