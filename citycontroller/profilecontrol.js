import user from '../citymodule/usermodel.js';
import jwt from 'jsonwebtoken';

let Myprofile = async(req,res)=>{
  
    
    if(req.headers.authorization){
     let token= req.headers.authorization;
     let obj =jwt.decode(token, "hello");
     if(obj){
            let result= await user.find({_id:obj.id})
            res.send({success:true,result : result})

     }else{
         res.send({success:false})
     }
    }else{
        res.send({success:false})
    }
    

}
export {Myprofile}