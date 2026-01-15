import express from 'express';
import { create, deleteall, getall, profilepic } from '../citycontroller/usercontroller.js';

let ans=express.Router()
ans.get("/",getall)
ans.post("/",create)
ans.delete("/deleteall",deleteall)
ans.put("/profilepic",profilepic)
export default ans;