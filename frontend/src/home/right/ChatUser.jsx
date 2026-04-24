import React from "react";
import useConversation from "../../stateManage/useConversation.js"
import useGetMessage from "../../context/useGetMessage.js";
import {useSocketContext} from "../../context/SocketContext.jsx"

const ChatUser = () => {
  const {selectedConversation}=useConversation()
  const {loading}=useGetMessage()
  // console.log(selectedConversation)

  // if(loading){
  //   return (<div className="pt-5 pl-5 h-[12vh] flex space-x-4 bg-gray-900 hover:bg-gray-600 duration-300"></div>)
  // }

  const {socket,onlineUsers}=useSocketContext();
  const isOnline=onlineUsers.includes(selectedConversation._id)

  return (
    <>
      <div className="pt-5 pl-5 h-[12vh] flex space-x-4 bg-gray-900 hover:bg-gray-600 duration-300">

        <div>
          <div className={`avatar avatar-${isOnline?"online":"offline"}`}>
            <div className="w-14 rounded-full">
              <img src="https://img.daisyui.com/images/profile/demo/gordon@192.webp" />
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-xl">{selectedConversation?.name}</h1>
          <span className="text-sm">{isOnline?"Online":"Offline"}</span>
        </div>

      </div>
    </>
  );
};

export default ChatUser;
