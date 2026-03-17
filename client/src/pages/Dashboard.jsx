import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import AuthContext from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import { FaPlus } from 'react-icons/fa';

function Dashboard() {
    const navigate = useNavigate();
    const { user, logout, loading } = useContext(AuthContext);

    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('Pending'); // Default to Pending
    const [showAddForm, setShowAddForm] = useState(false);

    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');

    useEffect(() => {
        if (loading) return;

        if (!user) {
            navigate('/login');
        } else {
            fetchTasks();
        }
    }, [user, navigate, loading]);

    const fetchTasks = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const response = await axios.get('/api/tasks', config);
            setTasks(response.data);
        } catch (error) {
            console.error(error);
            toast.error('Failed to fetch tasks');
        }
    };

    const addTask = async (taskData) => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const response = await axios.post('/api/tasks', taskData, config);
            setTasks([...tasks, response.data]);
            setShowAddForm(false);
            toast.success('Task added successfully');
        } catch (error) {
            console.error(error);
            toast.error('Failed to add task');
        }
    };

    const updateTask = async (task, updatedData) => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const response = await axios.put(`/api/tasks/${task._id}`, updatedData, config);

            setTasks(tasks.map((t) => (t._id === task._id ? response.data : t)));
            toast.success(`Task marked as ${updatedData.status || 'updated'}`);

        } catch (error) {
            console.error(error);
            toast.error('Failed to update task');
        }
    };

    const deleteTask = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.delete(`/api/tasks/${id}`, config);
                setTasks(tasks.filter((task) => task._id !== id));
                toast.success('Task deleted');
            } catch (error) {
                console.error(error);
                toast.error('Failed to delete task');
            }
        }
    };

    // Calculate Statistics
    const totalTasks = tasks.length;
    const completedCount = tasks.filter(t => t.status === 'Completed').length;
    const pendingCount = totalTasks - completedCount;

    const filteredTasks = tasks.filter((task) => {
        // Status Filter (from Sidebar)
        if (filter !== 'all' && task.status !== filter) return false;

        // Category Filter
        if (categoryFilter !== 'All' && task.category !== categoryFilter) return false;

        // Priority Filter
        if (priorityFilter !== 'All' && task.priority !== priorityFilter) return false;

        // Search Filter
        if (search && !task.title.toLowerCase().includes(search.toLowerCase())) return false;

        return true;
    }).sort((a, b) => {
        // Sort Pending first, then by date (newest first)
        if (a.status === b.status) {
            return new Date(b.createdAt) - new Date(a.createdAt);
        }
        return a.status === 'Pending' ? -1 : 1;
    });

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar setFilter={setFilter} onLogout={logout} user={user} />

            <div style={{ marginLeft: '250px', padding: '20px', width: '100%' }}>

                {/* Statistics Section */}
                <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                    <div className="card" style={{ flex: 1, textAlign: 'center', background: '#3498db', color: '#fff', padding: '20px' }}>
                        <h3>Total Tasks</h3>
                        <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{totalTasks}</p>
                    </div>
                    <div className="card" style={{ flex: 1, textAlign: 'center', background: '#2ecc71', color: '#fff', padding: '20px' }}>
                        <h3>Completed</h3>
                        <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{completedCount}</p>
                    </div>
                    <div className="card" style={{ flex: 1, textAlign: 'center', background: '#f39c12', color: '#fff', padding: '20px' }}>
                        <h3>Pending</h3>
                        <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{pendingCount}</p>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h1>My Tasks</h1>
                    <button className="btn" onClick={() => setShowAddForm(!showAddForm)}>
                        <FaPlus /> {showAddForm ? 'Close' : 'Add Task'}
                    </button>
                </div>

                {/* Search & Filter Bar */}
                <div className="card" style={{ display: 'flex', gap: '15px', padding: '15px', marginBottom: '20px', alignItems: 'center' }}>
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{ flex: 2, padding: '8px' }}
                    />
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        style={{ flex: 1, padding: '8px' }}
                    >
                        <option value="All">All Categories</option>
                        <option value="Personal">Personal</option>
                        <option value="Assignment">Assignment</option>
                        <option value="Project">Project</option>
                        <option value="Exam">Exam</option>
                    </select>
                    <select
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                        style={{ flex: 1, padding: '8px' }}
                    >
                        <option value="All">All Priorities</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>

                {showAddForm && (
                    <div style={{ marginBottom: '20px' }}>
                        <TaskForm onAdd={addTask} />
                    </div>
                )}

                <div className="task-list">
                    {filteredTasks.length > 0 ? (
                        filteredTasks.map((task) => (
                            <TaskItem key={task._id} task={task} onDelete={deleteTask} onUpdate={updateTask} />
                        ))
                    ) : (
                        <p>No tasks found matching your filters.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
