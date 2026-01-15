import express from 'express';
import {Myprofile} from '../citycontroller/profilecontrol.js';
let routes= express.Router()

routes.get("/",Myprofile)

export default routes;