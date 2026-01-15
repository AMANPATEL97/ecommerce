import city from "../citymodule/citymodel.js";
let getall=async(req,res)=>{

    let result=await city.find()

    res.send(result)
}


export {getall}