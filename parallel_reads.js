const http = require('http');
const fs = require('fs').promises;

const PORT = process.argv[2] || 3000;

const server = http.createServer(async (req, res) => {
    
    const startTime = Date.now();

    // Перевірка маршруту
    if (req.method !== 'GET' || req.url !== '/parallel') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
        return;
    }

    try {
        // === ПАРАЛЕЛЬНЕ виконання через Promise.all ===
        const files = await Promise.all([
            fs.readFile('a.txt', 'utf8'),
            fs.readFile('b.txt', 'utf8'),
            fs.readFile('c.txt', 'utf8')
        ]);

        const combined = (files[0] + files[1] + files[2]).trim();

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
    console.log(`✅ Parallel server running on http://localhost:${PORT}`);
});