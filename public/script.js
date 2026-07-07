const socket = io();

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

let drawing = false;

let lastX = 0; 
let lastY = 0; //for the end points of the multiplayer socket 


ctx.lineWidth = 5;
ctx.lineCap = "round";
ctx.strokeStyle = "black";

canvas.addEventListener("mousedown", (event) => {
    drawing = true;

    lastX = event.offsetX;
    lastY = event.offsetY;
});

canvas.addEventListener("mouseup", () => {
    drawing = false;
});

canvas.addEventListener("mousemove", (event) => {

    if (!drawing) return;

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(event.offsetX, event.offsetY);
    ctx.stroke();

    socket.emit("draw", {
        fromX: lastX,
        fromY: lastY,
        toX: event.offsetX,
        toY: event.offsetY
    });

    lastX = event.offsetX;
    lastY = event.offsetY;

});

socket.on("draw", (data) => {

    ctx.beginPath();
    ctx.moveTo(data.fromX, data.fromY);
    ctx.lineTo(data.toX, data.toY);
    ctx.stroke();

});

socket.on("draw", (data) => {

    ctx.beginPath();
    ctx.moveTo(data.fromX, data.fromY);
    ctx.lineTo(data.toX, data.toY);
    ctx.stroke();

});