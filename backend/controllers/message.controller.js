import Message from "../models/message.model.js"
import Conversation from "../models/conversation.model.js"
import { io,getReceiverSocketId } from "../SocketIO/server.js";

const sendMessage=async (req,res)=>{
    try {
        const message=req.body.message;
        const receiverId=req.params.id;
        const senderId=req.user._id // current login user

        let conversation= await Conversation.findOne({
            participants: {$all:[senderId,receiverId]}
        })

        if(!conversation){
            conversation=await Conversation.create({
                participants: [senderId,receiverId],
            })
        }

        const newMessage=new  Message({
            senderId,receiverId,message
        })

        if(newMessage){
            await newMessage.save();
            conversation.messages.push(newMessage._id)
            await conversation.save();
        }

        const receiverSocketId=getReceiverSocketId(receiverId);

        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage",newMessage)
        }

        res.status(201).json({message: "Message sent successfully",newMessage})

    } catch (error) {
        console.log("Error in send message controller")
        console.log(error)
        res.status(500).json({message: "Internal server error"})
    }
}

const getMessage=async(req,res)=>{
    try {
        const receiverId=req.params.id;
        const sernderId=req.user._id // current login user

        let coversation= await Conversation.findOne({
            participants: {$all:[sernderId,receiverId]}
        }).populate("messages")

        if(!coversation){
            return res.status(201).json([])
        }

        const messages=coversation.messages;
        res.status(201).json(messages)
    } catch (error) {
        console.log("Error in get message controller")
        console.log(error)
        res.status(500).json({message: "Internal server error"})
    }
}

export {sendMessage,getMessage}