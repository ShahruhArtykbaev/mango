const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

router.post("/tasks", async (req, res) => {

    try {
  
      const task = new Task({
        title: req.body.title,
        description: req.body.description
      });
  
      const savedTask = await task.save();
  
      res.status(201).json(savedTask);
  
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  
  });

  router.get("/tasks", async (req, res) => {

    try {
  
      const filter = {};
  
      if (req.query.status) {
        filter.status = req.query.status;
      }
  
      const tasks = await Task.find(filter);
  
      res.json(tasks);
  
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  
  });

  router.get("/tasks/:id", async (req, res) => {

    try {
  
      const task = await Task.findById(req.params.id);
  
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
  
      res.json(task);
  
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  
  });

  router.delete("/tasks/:id", async (req, res) => {

    try {
  
      const task = await Task.findByIdAndDelete(req.params.id);
  
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
  
      res.json({ message: "Task deleted" });
  
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  
  });

  router.patch("/tasks/:id", async (req, res) => {

    try {
  
      const updatedTask = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
  
      res.json(updatedTask);
  
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  
  });

  module.exports = router;