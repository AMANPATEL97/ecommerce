import {deleteproduct,updateproduct,saveproduct,
    deleteAllproduct,
    getallproduct,getbyidproduct,uploadimage,} 
from '../citycontroller/productcontroller.js';
import express from 'express';

let router=express.Router();

router.get("/",getallproduct)
router.get("/deleteall",deleteAllproduct)
router.get("/:id",getbyidproduct)
router.put("/:id",updateproduct)
router.put("/uploadimage/:id",uploadimage)
router.delete("/:id",deleteproduct)
router.post("/",saveproduct)

export default router;