const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require("mongoose");

dotenv.config();

mongoose.connect(`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@${process.env.DB_URL}`)
.then(() => console.log("mongoDB connected"))
.catch(err => console.log(err))

const api = express();
api.use(cors(origin="*"));
api.use(express.json());

const Schema = mongoose.Schema;

const TasksSchema = new Schema({
    task: String,
    checked: Boolean,
});

const TasksModel = mongoose.model("TasksModel", TasksSchema);


// const tasks = [{text :"Build an API", checked:true},{text :"Learn to build a perfect API", checked:false}];

api.get("/tasks", async (req, res) => {
    const tasks = await TasksModel.find();
    res.send(tasks);
});

api.get(("/tasks/:id"), (req, res) => {
    const id = req.params.id;

    if (id < 0 || id >= tasks.length) {
        res.status(404).send("Task not found");
    }else {
        res.send(tasks[id]);
    }

});

api.post("/tasks", (req, res) => {
    const task = req.body.newTask;
    tasks.unshift(task);
    res.send(tasks); 
});

api.delete("/tasks/delete-all", (req, res) => {
    tasks.length = 0; 
    res.send(tasks); 
});

api.delete("/tasks/:id", (req, res) => {
    const id = req.params.id;
    if (id < 0 || id >= tasks.length) {
        res.status(404).send("Task not found");
    } else {
        tasks.splice(id, 1);
        res.send(tasks);
    }
});


api.patch("/task-done",(req,res)=>{
    const updatingTask = req.body.checkedTask.task;

    const taskIndex = tasks.findIndex(task => task.text === updatingTask.text)

    // console.log(taskIndex)

    tasks[taskIndex] = {
        text: updatingTask.text,
        checked: req.body.checkedTask.checked
    };

    res.send(tasks);

});



api.listen(3000, () => {
    console.log("API is running on port 3000");
});