const pool = require('../db');

const getAllTodos = () => {
  return pool.query('SELECT * FROM todos ORDER BY created_at DESC');
};

const getTodoById = (id) => {
  return pool.query('SELECT * FROM todos WHERE id = ?', [id]);
};

const createTodo = ({ task, completed = 0 }) => {
  return pool.query('INSERT INTO todos (task, completed) VALUES (?, ?)', [task, completed]);
};


const updateTodo = (id, task, completed) => {
  return pool.query(
    'UPDATE todos SET task = ?, completed = ? WHERE id = ?',
    [task, completed, id]
  );
};

const deleteTodo = (id) => {
  return pool.query('DELETE FROM todos WHERE id = ?', [id]);
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};
