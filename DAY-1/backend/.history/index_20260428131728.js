import express from 'express';
import userRouter from './routes/userRoutes.js'

const app = express();

//This is a middleware that is used to convert JSON to JS object which is coming from Frontend
app.use(express.json());


app.use("/api/users",userRouter);


app.listen(5500,()=>{
    console.log("server is successfully connected to 5500 port");
})

