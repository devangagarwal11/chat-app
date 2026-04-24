import React,{useState} from "react";
import { TbLogout2 } from "react-icons/tb";
import axios from "axios"
import Cookies from "js-cookie"
import {useNavigate} from "react-router-dom"
import toast from "react-hot-toast";

const Logout = () => {
  const navigate=useNavigate()
  const [loading,setLoading]=useState(false)
  const handleLogout=async ()=>{
    setLoading(true)
    try {
      const res=await axios.post("http://localhost:5002/user/logout",{},{
        withCredentials: true
      })// pass withCredentials in config
      localStorage.removeItem("messenger")
      Cookies.remove("jwt")
      setLoading(false)
      toast.success("Logout Successfully")
      navigate("/login");
    } catch (error) {
      console.log("Error from logout component")
      console.log(error)
    }
  }
  return (
    <div className="w-[4%] bg-slate-950 text-white flex flex-col justify-end">
      <div className="p-3 align-bottom">
            <button type="button" onClick={handleLogout}>
              <TbLogout2  className="text-5xl p-2 hover:bg-gray-600 rounded-lg duration-300" />
            </button>
      </div>
    </div>
  );
};

export default Logout;
