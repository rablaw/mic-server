const WebSocket = require("ws");
const http = require("http");

// Create HTTP server (REQUIRED for Render)
const server = http.createServer((req, res) => {
    res.writeHead(200);
    res.end("WebSocket server is running");
});

// Attach WebSocket to HTTP server
const wss = new WebSocket.Server({ server });

let clients = [];

wss.on("connection", (ws) => {
    console.log("Client connected");

    clients.push(ws);

    ws.on("message", (data) => {
        console.log("Audio received:", data.length);

        clients.forEach(client => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(data);
            }
        });
    });

    ws.on("close", () => {
        console.log("Client disconnected");
        clients = clients.filter(c => c !== ws);
    });
});

// 🔥 IMPORTANT: use Render port
const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
