const Task = require("../model/taskHandel.js")

exports.homePage = (req, res) => {
    res.render('user/home', {
        title: "Home Page"
    })
}
exports.formPage = (req, res) => {
    res.render('user/formPage', {
        title: "Form Page"
    })
}
exports.submitFormPage = (req, res) => {
    // console.log("Submitted data is",req.body);
    const task_title = req.body.title;
    const task_description = req.body.description;
    const task_member = req.body.teamMembers;
    const task_date = req.body.date;
    // console.log({task_title,task_description,task_member,task_date});
    const taskData = new Task(task_title, task_description, task_member, task_date);
    taskData.saveData((err,isSave) => {
        if(err){
            console.log("Save/File error",err);
            return res.send("Something went wrong while saving the file!")
        }
        if (isSave) {
            res.redirect('/details');
        } else {
            // Handle duplicate title (re-render form with an error or redirect back)
            res.send("Task title already exists! Please choose a unique title.");
        }
    });




    // res.redirect('/details')
}
exports.submitTask = (req, res) => {
    res.render('user/taskFormSubmit.ejs', {
        title: "Success!!!"
    })
}
exports.tableView = (req, res) => {
    Task.fetchData((task) => {
        res.render('user/tableView', {
            title: "All Task",
            data: task
        })
    })
}
exports.editPage=(req,res)=>{
    let tTitle=req.params.title;
    Task.getTaskByTitle(tTitle,(err, task)=>{
        if(err){
            res.write("Task Not Found");
            res.end();
        }
        // console.log("Single Product",product);
        res.render("user/editTaskForm",{
            title:"Edit Task",
            data:task
        })
    })
}
exports.posteditPage=(req,res)=>{
    console.log("recieved data",req.body);
    const task_title = req.body.title;
    const productData = {
        task_description: req.body.description,
        task_members: req.body.teamMembers,
        task_date: req.body.date
    };
    Task.editData(task_title, productData, (err, updatedProduct)=>{
        if(err){
            res.write("<p>Something went wrong</p>")
            res.end();
        }
        console.log("Task Updated",updatedProduct);
        res.redirect('/table-view')
    });
}
exports.deletePage=(req,res)=>{
    let tTitle=req.params.title;
    Task.deleteData(tTitle, (err, deletedProduct) => {
        if (err) {
            res.write("<p>Something went wrong</p>")
            res.end();
        }
        console.log("Task Deleted:", deletedProduct);
        res.redirect('/table-view');
    });
}