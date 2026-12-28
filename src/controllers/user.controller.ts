import {type Request, type Response} from "express";
import User from "../models/user.model.js";
import{comparePassword,generateToken,hashpassword} from "../lib/hashedPassword.js";

interface User{
  name:string;
  email:string;
  number:number;
  password:string;
}
export const registerUser=async (req:Request<{}, {}, User>, res:Response)=>{
  try{
    const {email, number,name,password } =req.body;
    const hashedPassword = hashpassword(password);
    const exitingUser = await User.findOne({email:email});
    if(exitingUser){
      return res.status(400).json({message:"USER WITH THIS EMAIL ALREADY EXIT "});
    }
    const user = new User({
      email:email,
      name:name,
      number:number,
      password:hashedPassword,
    })
    await user.save();
    const payload ={
      id:user._id,
      email: user.email,
      name:user.name,
      number:user.get("number"),
    }
    return res.status(201).json({message:"USER CREATED SUCCESFULLY",user:payload});
  }catch(error){
    console.error("ERROR CREATING USER:",error);
    return res.status(500).json({message:"INTERNAL SERVER ERROR"});
  }
}
export const loginUser = async(req:Request<{},{},{email:string; password:string}>,res:Response)=>{
  try{
    const{email ,password}  = req.body;
    const user = await User.findOne({email:email});
    if(!user){
      return res.status(404).json({message:"USER NOT FOUND"});
    }
    const isMatch = await comparePassword(password,user.password);
    if( !isMatch){
      return res.status(401).json({message:"INVALID CREDENTALS"});
    }
    const payload={
      id: user._id,
      email: user.email,
      name: user.name,
      number: user.get("number"),
    };
const token = generateToken( payload);

return res.status(200).json({message:"LOGIN SUCCESSFUL",token});
}catch(error){
console.error("ERROR LOGING IN USER:",error);
return res.status(500).json({message:"INTERNAL SERVER ERROR"});
}}
export const getUsers = async(req:Request,res:Response)=>{
  try{
    const users = await User.find();
    return res.status(200).json({message:"USER SUCCESFULLY RETRIEVED",users});
  }catch(error){
    return res.status(500).json({message:"INTERNAL SERVER ERROR"});
  }}
