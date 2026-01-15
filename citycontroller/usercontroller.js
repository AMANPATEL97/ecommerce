import user from "../citymodule/usermodel.js";
import sha1 from 'sha1';
import jwt  from 'jsonwebtoken';
import path from 'path'

let create=async(req,res)=>{
    delete req.body.repasword;
    req.body.password = sha1(req.body.password)
    // console.log(req.body);return;
    let result=await user.create(req.body)
    res.send({success:true,result})
}

let getall=async(req,res)=>{

    let result=await user.find()
    res.send({success:true,result})

}
let deleteall=async(req,res)=>{
    await user.deleteMany()
    res.send({success:true})
}
let profilepic =async(req,res)=>{
    //  console.log("*********")
    // console.log(req.files)
    // return
if(req.headers.authorization){
    let token=req.headers.authorization;
    let obj= jwt.decode(token,"hello");
    if(obj){

        let phota=req.files.image;
        let name=phota.name;
        await user.updateMany({_id: obj.id },{image : name})
         phota.mv(path.resolve()+"/assets/user_images/"+name,(err)=>{
         res.send({success:true, name:name});
         })

    }else{
      res.send({success:false,msg : "un-authorized user"});   
    }


}else{
        res.send({success:false,msg : "un-authorized user"});
}


}


export {getall,create,deleteall,profilepic}