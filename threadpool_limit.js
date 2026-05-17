const http = require('http');
const crypto = require('crypto');

const PORT = process.argv[2] || 3000;

const server = http.createServer(async (req, res) => {
    
    const startTime = Date.now();

    if (req.method !== 'GET' || req.url !== '/threadpool-limit') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
        return;
    }

    try {
        const tasks = 8;
        const password = 'password';
        const salt = 'salt';
        const iterations = 100000;
        const keylen = 64;
        const digest = 'sha512';

        // Запускаємо 8 важких задач паралельно
        const promises = [];

        for (let i = 0; i < tasks; i++) {
            promises.push(
                new Promise((resolve) => {
                    crypto.pbkdf2(password, salt, iterations, keylen, digest, () => {
                        resolve();
                    });
                })
            );
        }

        // Чекаємо завершення всіх задач
        await Promise.all(promises);

        const durationMs = Date.now() - startTime;

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            tasks: tasks,
            durationMs: durationMs
        }));

    } catch (error) {
        console.error(error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Internal Server Error' }));
    }
});

server.listen(PORT, () => {
    console.log(`✅ Threadpool server running on http://localhost:${PORT}`);
});