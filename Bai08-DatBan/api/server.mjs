import { createServer } from 'node:http';
import { CAFES } from '../data/cafes.ts';

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'GET' && req.url === '/cafes') {
    res.end(JSON.stringify(CAFES));
    return;
  }
  res.writeHead(404).end(JSON.stringify({ error: 'Đường dẫn không hợp lệ' }));
});
server.listen(3001, '127.0.0.1', () => console.log('API đang chạy tại http://localhost:3001/cafes'));
