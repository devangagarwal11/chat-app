// api call will happen here

import React,{useState,useEffect} from 'react'
import useConversation from "../stateManage/useConversation.js"
import axios from "axios"

const useSendMessage = () => {
    const [loading,setLoading]=useState(false)
    const {messages,setMessages,selectedConversation}=useConversation()

      const sendMessages= async(message)=>{
        setLoading(true);
            try{
            const response= await axios.post(`http://localhost:5002/message/send/${selectedConversation._id}`,{message},{
                    withCredentials: true
                  });
            console.log(response.data)

            setMessages([...messages,response.data.newMessage]);
            setLoading(false);
        }catch(error){
            console.log("Error in useSendMessage: ",error)
            setLoading(false);
        }
        }

    //   sendMessages();

  return {sendMessages,loading}
    }

export default useSendMessage