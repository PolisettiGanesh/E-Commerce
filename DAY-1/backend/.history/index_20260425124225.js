const express = require('express');
import userRouter from './userRoutes'

const app = express();

app.use("/api/users",userRouter);


app.listen(5500,()=>{
    console.log("server is successfully connected to 5500 port");
})

