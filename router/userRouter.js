const express=require('express');
const {homePage, formPage, submitFormPage,submitTask,tableView,editPage,posteditPage,deletePage}=require('../controller/userController.js')
const userRouter=express.Router();

userRouter.get('/', homePage);

userRouter.get('/task-form', formPage);

userRouter.post('/form-submit', submitFormPage);

userRouter.get('/details' , submitTask);

userRouter.get('/table-view', tableView);

userRouter.get('/user/edit/:title', editPage);

userRouter.post('/formEditData', posteditPage);

userRouter.get('/user/delete/:title' , deletePage)


module.exports=userRouter;