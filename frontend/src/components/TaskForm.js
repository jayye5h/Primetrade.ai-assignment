import React, { useState, useEffect } from 'react';

const TaskForm = ({ task, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title,
                description: task.description,
                status: task.status,
                priority: task.priority,
            });
        }
    }, [task]);

    const { title, description, status, priority } = formData;

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSubmit(formData);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="title"><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>title</i>Task Title *</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={title}
                    onChange={onChange}
                    placeholder="Enter task title"
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="description"><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>description</i>Description</label>
                <textarea
                    id="description"
                    name="description"
                    value={description}
                    onChange={onChange}
                    placeholder="Add task details (optional)"
                    rows="4"
                />
            </div>
            <div className="form-group">
                <label htmlFor="status"><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>timeline</i>Status</label>
                <select id="status" name="status" value={status} onChange={onChange}>
                    <option value="pending"> Pending</option>
                    <option value="in-progress"> In Progress</option>
                    <option value="completed"> Completed</option>
                </select>
            </div>
            <div className="form-group">
                <label htmlFor="priority"><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>priority_high</i>Priority</label>
                <select id="priority" name="priority" value={priority} onChange={onChange}>
                    <option value="low"> Low</option>
                    <option value="medium"> Medium</option>
                    <option value="high">High</option>
                </select>
            </div>
            <div className="flex gap-4 justify-between">
                <button
                    type="button"
                    onClick={onCancel}
                    className="btn btn-secondary"
                    style={{ flex: 1 }}
                >
                    <i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>cancel</i>Cancel
                </button>
                <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <div className="spinner"></div>
                            {task ? 'Updating...' : 'Creating...'}
                        </>
                    ) : (
                        <>
                            {task ? <><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>save</i>Update Task</> : <><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>add_task</i>Create Task</>}
                        </>
                    )}
                </button>
            </div>
        </form>
    );
};

export default TaskForm;