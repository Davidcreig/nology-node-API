const express = require('express');
const cors = require('cors');

const api = express();
api.use(cors(origin="*"));
api.use(express.json());

const tasks = [{text :"Build an API", checked:true},{text :"Learn to build a perfect API", checked:false}];

api.get("/tasks", (req, res) => {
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