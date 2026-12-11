const express=require('express');
const path=require('path');
const userRouter=require('./router/userRouter.js')
PORT = 5000;
const server=express();

server.use(express.urlencoded({extended:true}));
server.use(express.json());

server.set('view engine','ejs');
server.set('views','view');


server.use(express.static(path.join(__dirname,"public")))
server.use(userRouter);
server.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
    
})