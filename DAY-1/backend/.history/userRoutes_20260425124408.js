// const express = require('express');
// const route = express.Router();

const {Router} = require('express');
const route = Router;
route.get('/get-all-users',(req,res)=>{
    res.send('')
})
route.post('/signup',(req,res)=>{

})

export default route;
