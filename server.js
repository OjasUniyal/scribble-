

/*Browser

      │

      ▼

HTTP Server

   │        │

Express   Socket.

*/ 


const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
    console.log("A player connected!");

    socket.on("draw", (data) => {
        socket.broadcast.emit("draw", data);
    });

    socket.on("disconnect", () => {
        console.log("A player disconnected!");
    });
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
