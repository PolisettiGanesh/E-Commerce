import express from 'express';
import userRouter from './routes/userRoutes.js'

const app = express();

app.use("/api/users",userRouter);


app.listen(5500,()=>{
    console.log("server is successfully connected to 5500 port");
})

