import React from "react";
import User from "./User";
import useGetAllUsers from "../../context/useGetAllUsers";

const Users = () => {
  const [allUsers,loading]=useGetAllUsers();
  console.log("Users component")
  console.log(allUsers)
  return (
    <div style={{maxHeight:"calc(84vh - 1vh)"}} className="py-2 overflow-y-auto flex-devang">
      {allUsers.map((user,index)=>{
        return <User key={index} user={user}/>
      })}
    </div>
  );
};

export default Users;
