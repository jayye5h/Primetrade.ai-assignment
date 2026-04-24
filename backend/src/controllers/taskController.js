const { validationResult } = require('express-validator');
const Task = require('../models/Task');

// @desc    Get all tasks
// @route   GET /api/v1/tasks
// @access  Private (user can see own, admin can see all)
const getTasks = async (req, res) => {
    try {
        let tasks;
        if (req.user.role === 'admin') {
            tasks = await Task.find().populate('user', 'username email');
        } else {
            tasks = await Task.find({ user: req.user.id });
        }

        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get single task
// @route   GET /api/v1/tasks/:id
// @access  Private (user can see own, admin can see all)
const getTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id).populate('user', 'username email');

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Check if user owns the task or is admin
        if (task.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Create task
// @route   POST /api/v1/tasks
// @access  Private
const createTask = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, status, priority } = req.body;

    try {
        const task = new Task({
            title,
            description,
            status,
            priority,
            user: req.user.id,
        });

        await task.save();
        await task.populate('user', 'username email');

        res.status(201).json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update task
// @route   PUT /api/v1/tasks/:id
// @access  Private (user can update own, admin can update all)
const updateTask = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Check if user owns the task or is admin
        if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const { title, description, status, priority } = req.body;

        task = await Task.findByIdAndUpdate(
            req.params.id,
            { title, description, status, priority },
            { new: true }
        ).populate('user', 'username email');

        res.json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete task
// @route   DELETE /api/v1/tasks/:id
// @access  Private (user can delete own, admin can delete all)
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Check if user owns the task or is admin
        if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        await Task.findByIdAndDelete(req.params.id);

        res.json({ message: 'Task removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
};