// const express = require('express');
// const route = express.Router();

import {Router} from ('express');
const route = Router;
route.get('/get-all-users',(req,res)=>{
    res.send('all users data');
})
route.post('/signup',(req,res)=>{
    res.send("Account created");
})

export default route;
