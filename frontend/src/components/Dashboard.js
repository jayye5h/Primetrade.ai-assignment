import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskList from './TaskList';
import TaskForm from './TaskForm';

const Dashboard = ({ user, onLogout, showMessage }) => {
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await axios.get('/api/v1/tasks');
            setTasks(res.data);
        } catch (err) {
            showMessage('Failed to fetch tasks', 'error');
        }
    };

    const handleCreateTask = async (taskData) => {
        try {
            const res = await axios.post('/api/v1/tasks', taskData);
            setTasks([...tasks, res.data]);
            setShowForm(false);
            showMessage('Task created successfully!');
        } catch (err) {
            showMessage('Failed to create task', 'error');
        }
    };

    const handleUpdateTask = async (taskData) => {
        try {
            const res = await axios.put(`/api/v1/tasks/${editingTask._id}`, taskData);
            setTasks(tasks.map(task => task._id === editingTask._id ? res.data : task));
            setEditingTask(null);
            setShowForm(false);
            showMessage('Task updated successfully!');
        } catch (err) {
            showMessage('Failed to update task', 'error');
        }
    };

    const handleDeleteTask = async (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await axios.delete(`/api/v1/tasks/${taskId}`);
                setTasks(tasks.filter(task => task._id !== taskId));
                showMessage('Task deleted successfully!');
            } catch (err) {
                showMessage('Failed to delete task', 'error');
            }
        }
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
        setShowForm(true);
    };

    const handleCancelForm = () => {
        setEditingTask(null);
        setShowForm(false);
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Welcome, {user.username} ({user.role})</h2>
                <button onClick={onLogout} className="btn btn-secondary">Logout</button>
            </div>

            <div style={{ marginBottom: '20px' }}>
                <button
                    onClick={() => setShowForm(true)}
                    className="btn btn-primary"
                    disabled={showForm}
                >
                    Add New Task
                </button>
            </div>

            {showForm && (
                <TaskForm
                    task={editingTask}
                    onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                    onCancel={handleCancelForm}
                />
            )}

            <TaskList
                tasks={tasks}
                user={user}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
            />
        </div>
    );
};

export default Dashboard;