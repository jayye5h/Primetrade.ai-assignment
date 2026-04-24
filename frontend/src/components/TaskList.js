import React from 'react';

const TaskList = ({ tasks, user, onEdit, onDelete }) => {
    if (tasks.length === 0) {
        return (
            <div className="text-center" style={{ padding: '3rem', color: '#718096' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}><i className="material-icons" style={{ fontSize: '3rem' }}>assignment</i></div>
                <h3>No tasks found</h3>
                <p>Create your first task to get started!</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map(task => (
                <div
                    key={task._id}
                    className={`task-item ${task.status === 'completed' ? 'completed' : ''}`}
                >
                    <div className="flex justify-between items-start mb-1">
                        <h3 style={{ margin: 0, flex: 1 }}>{task.title}</h3>
                        <div className="task-meta">
                            <span className={`task-status ${task.status}`}>
                                {task.status === 'in-progress' ? <><i className="material-icons" style={{ fontSize: '0.9rem', marginRight: '0.3rem' }}>hourglass_empty</i>In Progress</> :
                                    task.status === 'completed' ? <><i className="material-icons" style={{ fontSize: '0.9rem', marginRight: '0.3rem' }}>check_circle</i>Completed</> : <><i className="material-icons" style={{ fontSize: '0.9rem', marginRight: '0.3rem' }}>schedule</i>Pending</>}
                            </span>
                            <span className={`task-priority ${task.priority}`}>
                                {task.priority === 'high' ? <><i className="material-icons" style={{ fontSize: '0.9rem', marginRight: '0.3rem' }}>error</i>High</> :
                                    task.priority === 'medium' ? <><i className="material-icons" style={{ fontSize: '0.9rem', marginRight: '0.3rem' }}>warning</i>Medium</> : <><i className="material-icons" style={{ fontSize: '0.9rem', marginRight: '0.3rem' }}>info</i>Low</>}
                            </span>
                        </div>
                    </div>

                    {task.description && (
                        <p style={{ marginBottom: '1rem', color: '#4a5568' }}>
                            {task.description}
                        </p>
                    )}

                    <div className="task-date">
                        <i className="material-icons" style={{ fontSize: '0.9rem', marginRight: '0.3rem' }}>calendar_today</i>Created {new Date(task.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                        })}
                    </div>

                    {user.role === 'admin' && (
                        <div className="mt-1" style={{ fontSize: '0.9rem', color: '#718096' }}>
                            <i className="material-icons" style={{ fontSize: '0.8rem', marginRight: '0.3rem' }}>person</i>Assigned to: {task.user.username} ({task.user.email})
                        </div>
                    )}

                    <div className="task-actions" style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                        <button
                            onClick={() => onEdit(task)}
                            className="btn btn-secondary"
                            title="Edit task"
                        >
                            <i className="material-icons" style={{ fontSize: '1rem' }}>edit</i>
                        </button>
                        <button
                            onClick={() => onDelete(task._id)}
                            className="btn btn-danger"
                            title="Delete task"
                        >
                            <i className="material-icons" style={{ fontSize: '1rem' }}>delete</i>
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TaskList;