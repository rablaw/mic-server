const WebSocket = require('ws');

const port = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port });

let clients = [];

wss.on('connection', function connection(ws) {
    console.log('Client connected');

    clients.push(ws);

    ws.on('message', function incoming(data) {
        console.log('Audio received:', data.length);

        clients.forEach(client => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(data);
            }
        });
    });

    ws.on('close', () => {
        console.log('Client disconnected');
        clients = clients.filter(c => c !== ws);
    });
});

console.log("WebSocket server running");