console.log("Hello World!");const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
    res.statusCod = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello World!!!\n');
})

app.get('/hello', (req, res) => {
    res.json({message: 'Hello Fulano!!!'});
});

server.listen(port, hostname, () => {
    console.log(`Server rodando no endereço http://${hostname}:${port}/`);
})