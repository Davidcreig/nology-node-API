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
    text: String,
    checked: Boolean,
});

const TasksModel = mongoose.model("TasksModel", TasksSchema);


// const tasks = [{text :"Build an API", checked:true},{text :"Learn to build a perfect API", checked:false}];

api.get("/tasks", async (req, res) => {
    const tasks = await TasksModel.find();
    res.send(tasks);
});

api.get(("/tasks/:id"), async (req, res) => {
    try{
        const task = await TasksModel.findById(req.params.id);
        if(!task){
            return res.status(404).send("Task not found")
        }
    } catch(e){
        res.status(400).send("invalid ID")
    }
});

api.post("/tasks", async (req, res) => {
    const newTask = new TasksModel({
        text: req.body.text,
        checked : false
    });

    await newTask.save();

    const tasks = await TasksModel.find();
    res.send(tasks);
});

api.delete("/tasks/delete-all", async (req, res) => {
    await TasksModel.deleteMany({});
    const tasks = await TasksModel.find();
    res.send(tasks); 
});

api.delete("/tasks/:id", async (req, res) => {
    await TasksModel.findByIdAndDelete(req.params.id);
    const tasks = await TasksModel.find();
    res.send(tasks)
});


api.patch("/task-done/:id", async (req,res)=>{
    await TasksModel.findByIdAndUpdate(req.params.id,{
        checked : req.body.checked
    });
    const tasks = await TasksModel.find();
    res.send(tasks);
});



api.listen(3000, () => {
    console.log("API is running on port 3000");
});