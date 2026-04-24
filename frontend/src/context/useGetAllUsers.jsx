// This will be like a hook to get data of all users to display on homepage

import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import Cookies from "js-cookie"
import axios from "axios"

const useGetAllUsers = () => {
    const [allUsers,setAllUsers]=useState([])
    const [loading,setLoading]=useState()
    
    useEffect(()=>{
        const getUsers=async()=>{
            setLoading(true)
            try {
            const token=Cookies.get("jwt")
            const response=await axios.get("http://localhost:5002/user/getAllUsers",{
            withCredentials: true,
            headers: {
                Authorization: `Bearer ${token}`
            }
            })
            setAllUsers(response.data.filteredUsers)
            setLoading(false)
        } catch (error) {
            console.log("Error in useGetAllUsers"+error)
        }
        }
        getUsers()
    },[])
    return [allUsers,loading]
}

export default useGetAllUsers