import express from 'express';
import {getall} from '../citycontroller/citycon.js';


let routes=express.Router()
routes.get("/",getall)

export default routes;