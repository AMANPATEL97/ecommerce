import express from 'express';
import {getallcategory,getbyidcategory,getallcategoryAndsubcate,updatecategory,deletecategory,savecategory} from '../citycontroller/categorycontroller.js';

let router=express.Router()

router.get("/",getallcategory)
router.get("/subcate",getallcategoryAndsubcate)
router.get("/:id",getbyidcategory)
router.put("/:id",updatecategory)
router.delete("/:id",deletecategory)
router.post("/",savecategory)

export default router;