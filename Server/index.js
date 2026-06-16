const express=require("express");
const app=express();
const { v4: uuidv4 } = require("uuid");
const http=require("http");
const server = http.createServer(app);   //connecting express to server
const { Server } = require("socket.io");
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173"
    }
});     //connecting socket.io to server
const port=3000;    //port number
const rooms={};
server.listen(port,()=>{
    console.log(`Server is running on port number ${port}`);
});
//-----//
io.on("connection",(socket)=>{
   console.log("user connected successfully");
   //when a user messages
   socket.on("message",(username,text,id)=>{
     if(rooms[id]){
        rooms[id].messages.push({username,text,timer:Date.now()});
        io.to(id).emit("message", {username, text, timer: Date.now()})
     }
   });
   //creating a room
   socket.on("create-room",(username,timer)=>{
    const roomId=uuidv4();
     rooms[roomId]={
        users:[username],
        messages:[],
        timer: timer||600,
    }
    socket.join(roomId);
    socket.emit("room-created",roomId);
    const time=setInterval(()=>{
        rooms[roomId].timer--;
        io.to(roomId).emit("timer",rooms[roomId].timer);
    },1000);
    setTimeout(()=>{
     io.to(roomId).emit("room-expired"); 
     delete rooms[roomId]; 
      clearInterval(time); 
    },timer*1000);
   });
   //joining a room 
   socket.on("join-room",(id,username)=>{
    if(rooms[id]){
        const users=rooms[id].users;
        for(user of users){
           if(user===username){
            socket.emit("message","username already taken in this room");
            return ;
           } 
        }
    rooms[id].users.push(username);
    socket.join(id);
    socket.emit("room-joined", rooms[id].messages);
    io.to(id).emit("joined",username);
    }
    else
        socket.emit("message","room not found");
   })
   //when user leaves..
   socket.on("leave-room",(roomId,username)=>{
      if(!rooms[roomId]) return
    rooms[roomId].users = rooms[roomId].users.filter(user => user !== username)
    io.to(roomId).emit("user-left",username);
    socket.leave(roomId);
   })
   socket.on("disconnect",()=>{
    console.log("User Disconnected");
   });
});