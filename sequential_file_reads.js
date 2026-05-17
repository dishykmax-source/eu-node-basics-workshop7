const http = require('http');
const fs = require('fs').promises;

const PORT = process.argv[2] || 3000;

const server = http.createServer(async (req, res) => {
    
    const startTime = Date.now();

    if (req.method !== 'GET' || req.url !== '/sequential') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
        return;
    }

    try {
        const contentA = await fs.readFile('a.txt', 'utf8');
        const contentB = await fs.readFile('b.txt', 'utf8');
        const contentC = await fs.readFile('c.txt', 'utf8');

        const combined = (contentA + contentB + contentC).trim();

        const elapsedMs = Date.now() - startTime;

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            combined: combined,
            elapsedMs: elapsedMs
        }));

    } catch (error) {
        console.error(error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Failed to read files' }));
    }
});

server.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
});