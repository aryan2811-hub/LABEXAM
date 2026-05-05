const http = require('http');
const fs = require('fs');
const http = require('http');
const fs = require('fs');
const os = require('os');

const PORT = 3000;

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/updateUser') {
        const log = `Visitor at ${new Date().toISOString()}\n`;

        fs.appendFile('visitors.log', log, (err) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error writing log');
            }
            res.end('User updated');
        });
    }

    else if (req.method === 'GET' && req.url === '/saveLog') {
        fs.readFile('visitors.log', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error reading log');
            }
            res.end(data);
        });
    }

    else if (req.method === 'POST' && req.url === '/backup') {
        fs.copyFile('visitors.log', 'backup.log', (err) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error creating backup');
            }
            res.end('Backup created');
        });
    }

    else if (req.method === 'GET' && req.url === '/clearLog') {
        fs.writeFile('visitors.log', '', (err) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error clearing log');
            }
            res.end('Log cleared');
        });
    }

    else if (req.method === 'GET' && req.url === '/serverInfo') {
        const info = {
            platform: os.platform(),
            cpu: os.cpus(),
            freeMemory: os.freemem(),
            totalMemory: os.totalmem(),
            uptime: os.uptime()
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(info));
    }

    else {
        res.writeHead(404);
        res.end('Route not found');
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});