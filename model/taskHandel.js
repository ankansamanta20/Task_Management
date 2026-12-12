const fs = require('fs');
const path = require('path');

const fileLocation = path.join(__dirname, "..", "data", "taskData.json");

module.exports = class Task {
    constructor(ttitle, tdescription, tmembers, tdate) {
        this.task_title = ttitle;
        this.task_description = tdescription;
        this.task_members = tmembers;
        this.task_date = tdate;

    }
    saveData(callback) {
        fs.readFile(fileLocation, (err, fileContent) => {
            let taskData = [];

            try {
                if (!err) {
                    taskData = JSON.parse(fileContent);
                }
                // console.log("Data to be added:", this);
                //Check if task title already exist in existing file
                const cleanTitle = (str) => {
                    return str.trim().toLowerCase().split(' ').filter((word) => word !== '').join(' ');
                }
                const check = (task) => {
                    return cleanTitle(task.task_title) === cleanTitle(this.task_title)
                }
                const isDuplicate = taskData.some(check);

                if (isDuplicate) {
                    console.log("Duplicate title found:", this.task_title);
                    return callback(null, false); // Stop saving and notify controller
                }

                taskData.push(this);
                fs.writeFile(fileLocation, JSON.stringify(taskData), (err) => {
                    if (err) {
                        console.log("Error to write File", err);
                        return callback(err, false);
                    }
                    else {
                        console.log("Done");
                        return callback(null, true);

                    }
                })

            }
            catch (error) {
                console.log("Error while processing data", error);
                callback(error, false)
            }
        })
    }
    static fetchData(callback) {
        fs.readFile(fileLocation, (err, fileContent) => {
            if (err) {
                return callback([]);
            }
            try {
                callback(JSON.parse(fileContent))
            }
            catch (error) {
                return callback([]);
            }
        })
    }
    static getTaskByTitle(title, callback) {
        fs.readFile(fileLocation, (err, fileContent) => {
            if (err) {
                return callback(err, null)
            }
            try {
                let taskData = JSON.parse(fileContent)
                const tasks = taskData.find((task) => task.task_title === title)
                if (!tasks) {
                    console.log("Product not found");
                    return callback(null, null);
                }
                callback(null, tasks)
            }
            catch (error) {
                callback(error, null)
            }
        });
    }
    static editData(title, updatedData, callback) {
        fs.readFile(fileLocation, (err, fileContent) => {
            if (err) {
                return callback(err, null);
            }
            try {
                const productArray = JSON.parse(fileContent);
                //find the product using id
                const index = productArray.findIndex(prod => prod.task_title === title);
                console.log("Index of product to be updated", index);
                //check if the product exist
                if (index === -1) {
                    console.log("Product not found", id);
                    return callback(null, false)
                }
                let newValue = { ...productArray[index], ...updatedData }
                // console.log("old", productArray[index], "new", updatedData);

                productArray.splice(index, 1, newValue);
                // console.log("new product array", productArray);
                //writefile in json
                fs.writeFile(fileLocation, JSON.stringify(productArray),
                    (err) => {
                        if (err) {
                            return callback(err, null);
                        }
                        console.log("Product Updated Successfully");

                        callback(null, productArray[index])
                    }
                );

            }
            catch (error) {
                callback(error);
            }
        })
    }
    static deleteData(title, callback) {
        fs.readFile(fileLocation, (err, fileContent) => {
            if (err) {
                return callback(err, null);
            }
            try {
                const productArray = JSON.parse(fileContent);
                //find the product using id
                const index = productArray.findIndex(prod => prod.task_title === title);
                // console.log("Inddex of product to be updated",index);
                //check if the product exist
                if (index === -1) {
                    console.log("Task not found", title);
                    return callback(null, false)
                }

                const deleteingProduct = productArray.splice(index, 1);
                const deleteProduct = deleteingProduct[0];
                console.log("new product array", productArray);
                //writefile in json
                fs.writeFile(fileLocation, JSON.stringify(productArray),
                    (err) => {
                        if (err) {
                            return callback(err, null);
                        }
                        console.log("Product is Deleted Successfully");

                        callback(null, deleteProduct)
                    }
                );

            }
            catch (error) {
                callback(error);
            }
        })
    }
}