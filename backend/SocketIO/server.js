import {Server} from "socket.io"
import http from "http"
import express from "express"

const app=express()

const server=http.createServer(app);

const io=new Server(server,{
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
})

const users={}

//real time message code
export const getReceiverSocketId=(receiverId)=>{
    return users[receiverId]
}
// this function accepts user id and return socket id of that user

io.on("connection",(socket)=>{
    console.log("New client connected with socket id:",socket.id)

    const userId=socket.handshake.query.userId; // we use it to show online offline status for any client as any user connects we get userid and socket id printed in console and as he clicks on logout we get disconnected in console

    if(userId){
        users[userId]=socket.id;
        console.log("Hello:",users)
    }

    io.emit("getonline",Object.keys(users)) // all these users are online

    socket.on("disconnect",()=>{
        console.log("Client disconnected",socket.id)
        // as user disconnects we need to remove him from object
        delete users[userId];
        io.emit("getonline",Object.keys(users))
    })
})

export {app,io,server}