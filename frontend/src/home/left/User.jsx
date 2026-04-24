import React from "react";
import useConversation from "../../stateManage/useConversation.js";
import {useSocketContext} from "../../context/SocketContext.jsx"

const User = ({ user }) => {
  const { selectedConversation, setSelectedConversation } = useConversation();

  const isSelected = selectedConversation?._id === user._id; 
  // as when we set any user this component will be rerendered as it is using this state thus we use it to update css

  const {socket,onlineUsers}=useSocketContext();
  const isOnline=onlineUsers.includes(user._id)

  return (
    <div className={`hover:bg-slate-600 duration-300 ${isSelected?"bg-slate-700":""}`} onClick={()=>setSelectedConversation(user)}>
      <div className="flex space-x-4 px-8 py-7 hover:bg-slate-600 duration-300 cursor-pointer">
        <div className={`avatar avatar-${isOnline?"online":"offline"}`}>
          <div className="w-14 rounded-full">
            <img src="https://img.daisyui.com/images/profile/demo/gordon@192.webp" />
          </div>
        </div>

        <div>
          <h1 className="font-bold">{user.name}</h1>
          <span>{user.email}</span>
        </div>
      </div>
    </div>
  );
};

export default User;
