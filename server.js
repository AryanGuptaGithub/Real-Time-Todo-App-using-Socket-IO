// Complete the server.js file to make user's add, delete and update the todos.
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { Server } from "socket.io";
import Task from "./task.schema";

export const app = express();
app.use(cors());

export const server = http.createServer(app);

const io = new Server(server, {
    cors:{
        origin:"*",
        methods:['GET', 'POST']
    }
});

io.on("connection", async (socket) => {
    console.log("New Client connected");

    //send existing tasks when a new user joins 
    const tasks = await Task.find().sort({createdAt: 1});
    socket.emit('loadTasks', tasks);

    //Add tasks
    socket.io("addTask", async (taskText) => {
        const newTask = new Task({ text: taskText });
        await newTask.save();

        io.emit("addTask", newTask); // broadcast new task
    })

    // Delete Tasks
    socket.on("deleteTask", async (taskId) => {
        await Task.findByIdAndDelete(taskId);
        io.emit("deleteTask", taskId); // broadcast deleted task
    })

    socket.on("disconnect", () => {
        console.log("Client disconneted")
    })


})



