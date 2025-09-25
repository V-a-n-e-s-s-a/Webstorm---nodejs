const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
    let filePath = './public/index.html'; // default

    if (req.url === '/stylesheets/style.css') {
        filePath = './public/stylesheets/style.css';
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end('Not Found');
        } else {
            let contentType = 'text/html';
            if (path.extname(filePath) === '.css') contentType = 'text/css';
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});

