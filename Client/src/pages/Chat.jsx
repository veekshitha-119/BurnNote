import { useState, useEffect, useRef } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import socket from "../socket"
import { SiWechat } from "react-icons/si";
import "../chat.css"
import {   FiClock } from "react-icons/fi"
import { BiSend } from "react-icons/bi";
import { FcExpired } from "react-icons/fc";
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { MdHome, MdOutlineExitToApp, MdOutlineContentCopy } from "react-icons/md";
function Chat(){
    const location=useLocation();
     const { roomId,  userName, messages } = location.state || {};
     const [timer,setTimer]=useState(600);
     const [timeexpired,setTimeExpired]=useState(false);
     const [msgList, setMsgList] = useState(messages || [])
     const [input, setInput] = useState("");
     const bottomRef = useRef(null)
const navigate = useNavigate();
function copyRoomCode() {
    navigator.clipboard.writeText(roomId)
    toast.success("Room code copied!",{
        style:{backgroundColor:"black",color:"white"}
    })
}
useEffect(()=>{
    socket.on("message",(msg)=>{
        setMsgList((prev) => [...prev, msg])
    })
    socket.on("timer", (time) => {
    setTimer(time)
})
socket.on("joined", (username) => {
    setMsgList((prev) => [...prev, { type: "notification", text: `${username} joined the room` }])
})
socket.on("room-expired", () => {
    setTimeExpired(true)
})
socket.on("user-left",(username)=>{
    setMsgList((prev)=>[...prev,{type:"notification",text:`${username} left the room`}])
})
     return () => {
        socket.off("message")
        socket.off("timer")
    socket.off("room-expired")
    socket.off("joined")
    socket.off("user-left")
     }
},[]);
useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
}, [msgList])
function updateMsg(){
    if(input==="")
        return ;
    socket.emit("message",userName,input,roomId)
    setInput("")
}
    return <div className="main-chat">
        <ToastContainer position="bottom-right"  />
        <div className="chat-header">
    <h2 style={{color:"white"}}><SiWechat /> BurnNote</h2>
    <p style={{color:"white", fontSize:"12px"}}> #{roomId} <MdOutlineContentCopy onClick={copyRoomCode} style={{cursor:"pointer", marginLeft:"4px"}}/></p>
        <button className={timer < 60 ? "timer-red" : "timer-green"}>
            <FiClock /> {timer}s
        </button>
        <button className="leave-room" onClick={() => {
    socket.emit("leave-room", roomId, userName)
    navigate("/")
}}><MdOutlineExitToApp /> Leave Room</button>
</div>
        <br></br>
       {!timeexpired&&
        <div className="messages-area">
            {msgList.map((msg, index) => {
                if(msg.type === "notification")
        return <p key={index} style={{textAlign:"center", color:"#888", fontSize:"12px"}}>{msg.text}</p>
        return(
                <div key={index} className={msg.username === userName ? "bubble-row-me" : "bubble-row-other"}>
                    <div className={msg.username === userName ? "bubble-me" : "bubble-other"}>
                        {msg.username !== userName && <div className="bubble-name">{msg.username} </div>}
                        <div className="bubble-text">{msg.text}</div>
                        <div className="bubble-time">
        {new Date(msg.timer).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
    </div>
                    </div>
                </div>
        )
})}
            <div ref={bottomRef}></div>
        </div>
    }
    {
        timeexpired&&
        <div className="expired-screen">
            <div><FcExpired style={{fontSize:"50px"}}/></div>
            <h3>Room has expired!</h3>
            <p>All messages deleted.</p>
            <button onClick={() => navigate("/")}><MdHome/> Go back home</button>
        </div>
    }
    {!timeexpired &&
    <div className="input-area">
        <input type="text" placeholder="type a message..." value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={updateMsg}><BiSend  style={{fontSize:"25px"}}/></button>
    </div>
}
    </div>
}
export default Chat