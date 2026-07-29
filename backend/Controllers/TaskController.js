const TaskModel = require("../Models/TaskModel");

const createTask = async (req, res) => {
    try {
        const { taskName, isDone, priority, dueDate } = req.body;
        const userId = req.user._id || req.user.id;

        const newTask = new TaskModel({
            userId,
            user: userId,
            taskName,
            isDone: isDone || false,
            priority: priority || 'Medium',
            dueDate: dueDate ? new Date(dueDate) : null
        });

        await newTask.save();
        res.status(201).json({ message: 'Task is created', success: true, data: newTask });
    } catch (err) {
        console.error('Create task error:', err);
        res.status(500).json({ message: 'Failed to create task', success: false });
    }
}

const fetchAllTasks = async (req, res) => {
    try {
        const userId = req.user._id || req.user.id;
        const tasks = await TaskModel.find({
            $or: [{ userId }, { user: userId }]
        }).sort({ createdAt: -1 });

        res.status(200).json({ message: 'All Tasks', success: true, data: tasks });
    } catch (err) {
        console.error('Fetch tasks error:', err);
        res.status(500).json({ message: 'Failed to get all tasks', success: false });
    }
}

const updateTaskById = async (req, res) => {
    try {
        const id = req.params.id;
        const userId = req.user._id || req.user.id;
        const body = req.body;

        if (body.dueDate) {
            body.dueDate = new Date(body.dueDate);
        }

        const updatedTask = await TaskModel.findOneAndUpdate(
            { _id: id, $or: [{ userId }, { user: userId }] },
            { $set: { ...body } },
            { new: true }
        );

        if (!updatedTask) {
            return res.status(404).json({ message: 'Task not found or unauthorized', success: false });
        }

        res.status(200).json({ message: 'Task Updated', success: true, data: updatedTask });
    } catch (err) {
        console.error('Update task error:', err);
        res.status(500).json({ message: 'Failed to update task', success: false });
    }
}

const deleteTaskById = async (req, res) => {
    try {
        const id = req.params.id;
        const userId = req.user._id || req.user.id;

        const deletedTask = await TaskModel.findOneAndDelete({
            _id: id,
            $or: [{ userId }, { user: userId }]
        });

        if (!deletedTask) {
            return res.status(404).json({ message: 'Task not found or unauthorized', success: false });
        }

        res.status(200).json({ message: 'Task is deleted', success: true });
    } catch (err) {
        console.error('Delete task error:', err);
        res.status(500).json({ message: 'Failed to delete task', success: false });
    }
}

module.exports = {
    createTask,
    fetchAllTasks,
    updateTaskById,
    deleteTaskById
}