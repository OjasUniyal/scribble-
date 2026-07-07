// =====================================
// SOCKET CONNECTION
// =====================================

const socket = io();


// =====================================
// USERNAME
// =====================================

const username = localStorage.getItem("username");

if (!username) {
    window.location.href = "login.html";
}

socket.emit("joinGame", username);


// =====================================
// PLAYER LIST
// =====================================

const playersList = document.getElementById("players");

socket.on("playerList", (players) => {

    playersList.innerHTML = "";

    players.forEach((player) => {

        const li = document.createElement("li");
        li.textContent = player.username;

        playersList.appendChild(li);

    });

});


// =====================================
// CANVAS SETUP
// =====================================

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

ctx.lineWidth = 5;
ctx.lineCap = "round";
ctx.strokeStyle = "#000000";

let drawing = false;


// =====================================
// GET MOUSE POSITION
// =====================================

function getMousePos(event) {

    const rect = canvas.getBoundingClientRect();

    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };

}


// =====================================
// START DRAWING
// =====================================

canvas.addEventListener("mousedown", (event) => {

    drawing = true;

    const pos = getMousePos(event);

    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);

    socket.emit("drawing", {
        type: "start",
        x: pos.x,
        y: pos.y
    });

});


// =====================================
// DRAW
// =====================================

canvas.addEventListener("mousemove", (event) => {

    if (!drawing) return;

    const pos = getMousePos(event);

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    socket.emit("drawing", {
        type: "draw",
        x: pos.x,
        y: pos.y
    });

});


// =====================================
// STOP DRAWING
// =====================================

canvas.addEventListener("mouseup", () => {

    if (!drawing) return;

    drawing = false;

    ctx.beginPath();

    socket.emit("drawing", {
        type: "end"
    });

});


canvas.addEventListener("mouseleave", () => {

    if (!drawing) return;

    drawing = false;

    ctx.beginPath();

    socket.emit("drawing", {
        type: "end"
    });

});

// =====================================
// RECEIVE DRAWING FROM OTHER PLAYERS
// =====================================

let remoteDrawing = false;

socket.on("drawing", (data) => {

    switch (data.type) {

        case "start":

            remoteDrawing = true;

            ctx.beginPath();
            ctx.moveTo(data.x, data.y);

            break;

        case "draw":

            if (!remoteDrawing) return;

            ctx.lineTo(data.x, data.y);
            ctx.stroke();

            break;

        case "end":

            remoteDrawing = false;

            ctx.beginPath();

            break;

    }

});


// =====================================
// CHAT SYSTEM
// =====================================

const chatBox = document.getElementById("chat-box");
const messageInput = document.getElementById("message");
const sendButton = document.getElementById("sendBtn");


// Send message
function sendMessage() {

    const message = messageInput.value.trim();

    if (message === "") return;

    socket.emit("chatMessage", message);

    messageInput.value = "";

    messageInput.focus();

}


// Send button
sendButton.addEventListener("click", sendMessage);


// Press Enter
messageInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        sendMessage();

    }

});


// Receive messages
socket.on("chatMessage", (data) => {

    const div = document.createElement("div");

    div.classList.add("chat-message");

    div.innerHTML = `<strong>${data.username}:</strong> ${data.message}`;

    chatBox.appendChild(div);

    // Auto-scroll
    chatBox.scrollTop = chatBox.scrollHeight;

});