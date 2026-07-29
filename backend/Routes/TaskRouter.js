const { createTask, fetchAllTasks, updateTaskById, deleteTaskById } = require('../Controllers/TaskController');
const { protect } = require('../Middlewares/AuthMiddleware');

const router = require('express').Router();

// Apply protect auth middleware to all task routes
router.use(protect);

// To get all tasks for logged in user
router.get('/', fetchAllTasks);

// To create a task
router.post('/', createTask);

// To update a task
router.put('/:id', updateTaskById);

// To delete a task
router.delete('/:id', deleteTaskById);

module.exports = router;