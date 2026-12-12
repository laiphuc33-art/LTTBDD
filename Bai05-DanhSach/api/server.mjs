import { createServer } from 'node:http';
import { CAFES } from '../data/cafes.ts';

const server = createServer((req, res) => {

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' && req.url === '/cafes') {
    res.writeHead(200);
    res.end(JSON.stringify(CAFES));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({
      message: 'Không tìm thấy dữ liệu'
    }));
  }

});

server.listen(3001, '127.0.0.1', () => {
  console.log('API: http://localhost:3001/cafes');
});