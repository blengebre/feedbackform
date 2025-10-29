
const {enterUser}=require('../controller/inter');
const express=require('express');
const router=express.Router();
router.post('/enter',enterUser);
module.exports=router;