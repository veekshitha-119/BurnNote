import { useState, useEffect, useRef } from "react"
import socket from "../socket"  //go up one level to src and import socket.js
import { useNavigate } from "react-router-dom"
import "../home.css"
import { SiWechat } from "react-icons/si";
import { FiPlus } from "react-icons/fi";
import { FiUser } from "react-icons/fi";
import {   FiClock, FiKey, FiLogIn, FiAlertCircle } from "react-icons/fi"
import { MdOutlineErrorOutline } from "react-icons/md";
function Home(){
    const [userName,setUserName]=useState("");
    const [roomCode, setRoomCode] = useState("");
    const [roomId, setRoomId] = useState("");
    const [err,setErr]=useState("");
    const [time,SetTime]=useState(0);
    const userNameRef = useRef("")
    const roomCodeRef = useRef("")
     const navigate = useNavigate()
    useEffect(() => {
        socket.on("room-created", (roomId) => {
            setRoomId(roomId);
            navigate("/chat", { state: { roomId, userName:userNameRef.current, messages:[] } })
        })
        socket.on("room-joined", (messages) => {
            navigate("/chat", { state: { roomId:roomCodeRef.current, userName:userNameRef.current, messages } })
        })
        socket.on("message",(msg)=>{
            setErr(msg);
        })
        return () => {
            socket.off("room-created")
            socket.off("room-joined")
             socket.off("message")
        }
    }, [])
    function updateRoomId(){
        if(userName==="")
            return ; 
       socket.emit("create-room",userName,time);
    }
    function checkRoomCode(){
        if(userName==="" || roomCode==="")
            return ; 
        socket.emit("join-room", roomCode, userName)
    }
    return <div className="Body">
        <div className="heading">
            < SiWechat style={{ fontSize: "80px"}}/ >
            <h1 className="heading">BurnNote</h1>
        <p>Room Self-Destructs when timer ends</p>
        </div>
        <div className="input-wrap">
    <FiUser />
    <input type="text" placeholder="enter username..." value={userName} onChange={(event)=>{setUserName(event.target.value); userNameRef.current = event.target.value}}/>
</div>
        <div className="main">
            <div className="create">
                <h2>Create Room</h2>
            <div className="input-wrap">
    <FiClock />
    <input type="number" placeholder="time in seconds..." onChange={(e)=>{SetTime(e.target.value)}}/>
</div>
            <button onClick={updateRoomId}><FiPlus style={{fontSize:"13px"}} /> Create Room </button>
            <br></br>
            </div>
            <br></br>
            <div className="join">
                 <h2>Join Room</h2>
             <div className="input-wrap">
    <FiKey />
    <input type="text" placeholder="enter room code..." value={roomCode} onChange={(e)=>{setRoomCode(e.target.value); roomCodeRef.current=e.target.value}}/>
</div>
            <button onClick={checkRoomCode}><FiLogIn /> Join Room</button>
            <br></br>
            {err&&< p className="error" ><MdOutlineErrorOutline /> {err}</p>}
            </div>
            
        </div>
    </div>
   
}
export default Home