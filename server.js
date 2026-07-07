const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let players = [];

io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    // =========================
    // PLAYER JOIN
    // =========================

    socket.on("joinGame", (username) => {

        socket.username = username;

        players.push({
            id: socket.id,
            username: username
        });

        io.emit("playerList", players);

        console.log(username + " joined.");

    });


    // =========================
    // DRAWING
    // =========================

    socket.on("drawing", (data) => {

        socket.broadcast.emit("drawing", data);

    });


    // =========================
    // CHAT
    // =========================

    socket.on("chatMessage", (message) => {

        io.emit("chatMessage", {

            username: socket.username,

            message: message

        });

    });


    // =========================
    // DISCONNECT
    // =========================

    socket.on("disconnect", () => {

        console.log(socket.username + " left.");

        players = players.filter(player => player.id !== socket.id);

        io.emit("playerList", players);

    });

});

const PORT = 3000;

server.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});