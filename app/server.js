const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/health') {
    res.writeHead(200);
    return res.end(JSON.stringify({status: 'healthy'}));
  }

  res.writeHead(200);
  res.end(JSON.stringify({
    application: 'AWS Production DevOps Platform',
    version: '1.0.0',
    status: 'running'
  }));
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Application running on port 3000');
});
