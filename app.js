const express = require("express");
const path = require("path");
const {Server} = require("socket.io");
const app = express();
const port = 4000;

app.use(express.static(path.join(__dirname,'public')));
const server = app.listen(port,()=>{
    console.log(`Server is listening on port ${port}`);
})
const io = new Server(server);

let socketsConected = new Set()

io.on('connection',onConnected)

function onConnected(socket) {

  console.log('Socket connected', socket.id)
  socketsConected.add(socket.id)
  io.emit('clients-total', socketsConected.size)

  socket.on('disconnect', () => {
    console.log('Socket disconnected', socket.id)
    socketsConected.delete(socket.id)
    io.emit('clients-total', socketsConected.size)
  })

  socket.on('message', (data) => {
    // console.log(data)
    socket.broadcast.emit('chat-message', data)
  })

  socket.on('feedback', (data) => {
    socket.broadcast.emit('feedback', data)
  })
}