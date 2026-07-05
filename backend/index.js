const http = require('http');
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello World from Backend API Service!\n');
});
server.listen(5000, () => console.log('Backend API running on port 5000'));
