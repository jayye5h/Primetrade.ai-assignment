import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskList from './TaskList';
import TaskForm from './TaskForm';

const Dashboard = ({ user, onLogout, showMessage }) => {
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const res = await axios.get('/api/v1/tasks');
            setTasks(res.data);
        } catch (err) {
            showMessage('Failed to fetch tasks', 'error');
        } finally {
            setLoading(false);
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
        <div className="dashboard-container">
            <div className="header">
                <div className="user-info">
                    <div className="user-avatar">
                        {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div className="user-details">
                        <h3>Welcome back, {user.username}! <i className="material-icons" style={{ fontSize: '1.2rem', marginLeft: '0.5rem' }}>celebration</i></h3>
                        <span className="user-role">{user.role === 'admin' ? <><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.3rem' }}>admin_panel_settings</i>Administrator</> : <><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.3rem' }}>person</i>User</>}</span>
                    </div>
                </div>
                <button onClick={onLogout} className="btn btn-secondary">
                    <i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>logout</i>Logout
                </button>
            </div>

            <div className="flex justify-between items-center mb-2">
                <div>
                    <h3><i className="material-icons" style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>list_alt</i>Your Tasks</h3>
                    <p style={{ color: '#718096', fontSize: '0.9rem' }}>
                        {user.role === 'admin' ? 'Manage all tasks in the system' : 'Create and manage your personal tasks'}
                    </p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="btn btn-primary"
                    disabled={showForm}
                >
                    <i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>add</i>Add New Task
                </button>
            </div>

            {loading ? (
                <div className="loading" style={{ justifyContent: 'center', padding: '2rem' }}>
                    <div className="spinner"></div>
                    <span>Loading tasks...</span>
                </div>
            ) : (
                <TaskList
                    tasks={tasks}
                    user={user}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                />
            )}

            {showForm && (
                <div className="modal-overlay" onClick={handleCancelForm}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingTask ? <><i className="material-icons" style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>edit</i>Edit Task</> : <><i className="material-icons" style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>add_circle</i>Create New Task</>}</h3>
                            <button className="modal-close" onClick={handleCancelForm}>×</button>
                        </div>
                        <TaskForm
                            task={editingTask}
                            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                            onCancel={handleCancelForm}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;