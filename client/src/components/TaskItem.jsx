import { FaTrash, FaCheck, FaTimes } from 'react-icons/fa';

function TaskItem({ task, onDelete, onUpdate }) {
    const priorityColor = {
        High: '#e74c3c',
        Medium: '#f1c40f',
        Low: '#2ecc71',
    };

    const formattedDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No Date';

    // Date Logic for Highlighting
    const isOverdue = task.dueDate && new Date(task.dueDate).setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0) && task.status !== 'Completed';
    const isToday = task.dueDate && new Date(task.dueDate).toDateString() === new Date().toDateString() && task.status !== 'Completed';

    const cardStyle = {
        position: 'relative',
        borderLeft: `5px solid ${priorityColor[task.priority]}`,
        backgroundColor: '#fff',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        border: isOverdue ? '2px solid #e74c3c' : isToday ? '2px solid #f1c40f' : '1px solid #eee',
        // Make sure borderLeft overrides the general border if needed, or handle differently.
        // Actually, borderLeft is specific, so it should stay. 
        // Let's use outline for date status to avoid conflict or just add a class.
        // For beginner interview: conditional border color is fine.
    };

    // Category Colors (Beginner friendly approach)
    const categoryColor = {
        Assignment: '#3498db',
        Exam: '#9b59b6',
        Project: '#e67e22',
        Personal: '#1abc9c',
        General: '#95a5a6'
    };

    return (
        <div className="card" style={{
            ...cardStyle,
            border: isOverdue ? '2px solid #e74c3c' : isToday ? '2px solid #f1c40f' : 'none',
            borderLeft: `5px solid ${priorityColor[task.priority]}` // Keep priority indicator
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ textDecoration: task.status === 'Completed' ? 'line-through' : 'none' }}>{task.title}</h3>
                <div style={{ display: 'flex', gap: '5px' }}>
                    <span style={{ fontSize: '10px', background: categoryColor[task.category] || '#ccc', color: '#fff', padding: '2px 8px', borderRadius: '10px' }}>
                        {task.category || 'Personal'}
                    </span>
                    <span style={{ fontSize: '10px', background: '#eee', padding: '2px 8px', borderRadius: '10px' }}>
                        {task.priority}
                    </span>
                </div>
            </div>

            <p style={{ margin: '10px 0', color: '#666' }}>{task.description}</p>
            <p style={{ fontSize: '14px', color: isOverdue ? 'red' : '#999', fontWeight: isOverdue ? 'bold' : 'normal' }}>
                Due: {formattedDate} {isOverdue && '(Overdue)'} {isToday && '(Today)'}
            </p>

            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <button
                    onClick={() => onUpdate(task, { status: task.status === 'Completed' ? 'Pending' : 'Completed' })}
                    className="btn"
                    style={{ padding: '5px 10px', fontSize: '14px', background: task.status === 'Completed' ? '#f39c12' : '#2ecc71', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                >
                    {task.status === 'Completed' ? <FaTimes /> : <FaCheck />}
                </button>

                <button
                    onClick={() => onDelete(task._id)}
                    className="btn btn-danger"
                    style={{ padding: '5px 10px', fontSize: '14px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                >
                    <FaTrash />
                </button>
            </div>
        </div>
    );
}

export default TaskItem;
