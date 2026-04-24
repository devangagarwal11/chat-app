import React, { useEffect } from 'react'
import {useSocketContext} from "./SocketContext.jsx"
import useConversation from '../stateManage/useConversation.js'
import sound from "../assets/notification.mp3"
import { useAuth } from './AuthProvider.jsx'

const useGetSocketMessage = () => {
    const {socket}=useSocketContext()

    const { authUser } = useAuth();

    const {messages,setMessages}=useConversation();

    useEffect(()=>{
        socket.on("newMessage",(newMessage)=>{
            setMessages([...messages,newMessage])
            if (newMessage.receiverId === authUser.user._id) {
                const notification = new Audio(sound);
                notification.play();
            }
        })

        return ()=>socket.off("newMessage")
    },[socket,messages,setMessages])
}

export default useGetSocketMessage