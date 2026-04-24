import React,{useEffect} from "react";
import ChatUser from "./ChatUser";
import Messages from "./Messages";
import Type from "./Type";
import useConversation from "../../stateManage/useConversation.js";
import {useAuth} from "../../context/AuthProvider"

const Right = () => {
  const { selectedConversation, setSelectedConversation } = useConversation();

  useEffect(() => {
    return ()=>setSelectedConversation(null);
  }, []);

  return (
    <div className="w-full bg-slate-800 text-gray-300">
    <div>
      {!selectedConversation ? (
        <Nochat></Nochat>
      ) : (
        <>
            <ChatUser></ChatUser>
            {/* as we want messages scrollable so be wrap messages in div */}
            <div
              className="py-2 overflow-y-auto flex-devang"
              style={{ maxHeight: "calc(88vh - 8vh)" }}
            >
              <Messages></Messages>
            </div>

            <Type></Type>
        </>
      )}
      </div>
    </div>
  );
};

const Nochat=()=>{
  const {authUser}=useAuth() //loggedin user data
  console.log(authUser)

  return(<>
  <div className="flex h-screen flex-col items-center justify-center text-center space-y-3">
    <h1 className="font-semibold text-2xl">No conversation selected</h1>
    <p className="text-gray-400">Select a conversation to start a chat</p>
    
    {authUser?.user?.name && (
      <p className="mt-4 text-lg font-medium text-green-400">
        Welcome, {authUser.user.name} 👋
      </p>
    )}
  </div>
</>)
}

export default Right;
