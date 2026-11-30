const http = require('node:http');

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>Hello World!</h1>');
}).listen(8080, () => {
  console.log('Server running at http://localhost:8080/');
});