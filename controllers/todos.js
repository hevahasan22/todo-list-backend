const todoQueries = require('../queries/todos');
const express=require('express')
const app=express()
app.use(express.json());
const getTodos = async (req, res) => {
  try {
    const [rows] = await todoQueries.getAllTodos();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getTodo = async (req, res) => {
  try {
    const [rows] = await todoQueries.getTodoById(req.params.id);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createTodo = async (req, res) => {
  try {
    const { task, completed = 0 } = req.body;

    if (!task) {
      return res.status(400).json({ error: "Task is required" });
    }

    // Insert the new todo
    const [result] = await todoQueries.createTodo({ task, completed });

    // Fetch the newly created todo using insertId
    const [newTodo] = await todoQueries.getTodoById(result.insertId);

    res.status(201).json(newTodo[0],{message:"the mission has been created"});
  } catch (error) {
    console.error("CreateTodo Error:", error);
    res.status(500).json({ error: error.message });
  }
};


const updateTodo = async (req, res) => {
  try {
    await todoQueries.updateTodo(
      req.params.id,
      req.body.task,
      req.body.completed
    );
    const [updatedTodo] = await todoQueries.getTodoById(req.params.id);
    if (updatedTodo.length === 0) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json(updatedTodo[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteTodo = async (req, res) => {
  try {
    await todoQueries.deleteTodo(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo
};