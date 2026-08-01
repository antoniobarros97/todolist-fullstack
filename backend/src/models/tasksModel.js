const connection = require('./connection');

const getAll = async () => {
  const [tasks] = await connection.execute('SELECT * FROM tasks');
  return tasks;
};

const createTask = async (task) => {
  const {title} = task;

  const dateUTC = new Date(Date.now()).toUTCString();

  const query = 'INSERT INTO tasks (title, status, created_at) VALUES (?, ?, ?)';

  const [createdTask] = await connection.execute(query, [title, 'Pendente', dateUTC]);

  return {insertId: createdTask.insertId};
};

 
const deleteTask = async (id) => {

  const queryDelete = 'DELETE FROM tasks WHERE id = ?';

  const removedTask = await connection.execute(queryDelete, [id]);
  return removedTask;

};

const updateTask = async (id, task) => {
  
  const { title, status } = task; 

  const queryUpdate = 'UPDATE tasks SET title = ?, status = ? WHERE id = ?';

  const [updatedTask] = await connection.execute(queryUpdate, [title, status, id]);
  return updatedTask;

};




module.exports = {
  getAll,
  createTask,
  deleteTask,
  updateTask
};

