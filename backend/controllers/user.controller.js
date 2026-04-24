import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
import {createTokenAndSaveCookie} from "../jwt/generateToken.js"

const signup=async (req,res)=>{
    try {
        const {name,email,password,confirmPassword}=req.body;
    
        if(password !== confirmPassword){
            return res.status(400).json({message: "Password is incorrect"})
        }
    
        const user=await User.findOne({email})
        if(user){
            return res.status(400).json({message: "Email already exists"})
        }

        // hashing the password

        const hashedPassword=await bcrypt.hash(password,10)
    
        const newUser=await new User({name,email,password: hashedPassword})
    
        await newUser.save();

        if(newUser){
            createTokenAndSaveCookie(newUser._id,res)
             res.status(201).json({message: "User registered successfully",user:{
            _id: newUser._id,
            name:newUser.name,
            email: newUser.email,
        }})
        }
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "Server Error"})
    }
}

const login=async (req,res)=>{
    try {
        const {email,password}=req.body;
    
        const user=await User.findOne({email})

        const isMatch=await bcrypt.compare(password,user.password)

        if(!user || !isMatch){
            return res.status(404).json({message: "Invalid user or password"})
        }

        createTokenAndSaveCookie(user._id,res)

        res.status(200).json({message: "Userlogged in success",user:{
            _id: user._id,
            name:user.name,
            email: user.email,
        }})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "Server Error"})
    }
}

const logout=async (req,res)=>{
    try {
        res.clearCookie("jwt")
        res.status(200).json({message: "User logout success"})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "Server Error"})
    }
}

const getAllUsers=async (req,res)=>{
    try {
        const loggedInUser= req.user._id;
        // ne means not equal we want to get id of all users whose id is not equal to current user id
        const filteredUsers= await User.find({_id:{$ne: loggedInUser}}).select("-password")
        res.status(200).json({filteredUsers})
    } catch (error) {
        console.log("Error in allUsers controller:"+error)
        return res.status(500).json({message: "Server Error"})
    }
}

export {signup,login,logout,getAllUsers}