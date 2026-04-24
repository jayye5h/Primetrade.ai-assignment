import React from 'react';

const TaskList = ({ tasks, user, onEdit, onDelete }) => {
    if (tasks.length === 0) {
        return <p>No tasks found.</p>;
    }

    return (
        <div className="task-list">
            <h3>Your Tasks</h3>
            {tasks.map(task => (
                <div key={task._id} className="task-item">
                    <h4>{task.title}</h4>
                    <p>{task.description}</p>
                    <p><strong>Status:</strong> {task.status}</p>
                    <p><strong>Priority:</strong> {task.priority}</p>
                    <p><strong>Created:</strong> {new Date(task.createdAt).toLocaleDateString()}</p>
                    {user.role === 'admin' && (
                        <p><strong>User:</strong> {task.user.username} ({task.user.email})</p>
                    )}
                    <div>
                        <button onClick={() => onEdit(task)} className="btn btn-secondary">Edit</button>
                        <button onClick={() => onDelete(task._id)} className="btn btn-danger">Delete</button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TaskList;