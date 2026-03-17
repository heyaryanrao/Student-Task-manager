import { FaTasks, FaCheck, FaHourglassHalf, FaSignOutAlt } from 'react-icons/fa';

function Sidebar({ setFilter, onLogout, user }) {
    return (
        <div className="sidebar" style={{
            width: '250px',
            background: '#fff',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            padding: '20px',
            boxShadow: '2px 0 5px rgba(0,0,0,0.05)'
        }}>
            <div className="user-info" style={{ marginBottom: '30px', textAlign: 'center' }}>
                <h2>Task Manager</h2>
                <p>Welcome, {user && user.name}</p>
            </div>

            <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '10px' }}>
                    <button
                        onClick={() => setFilter('all')}
                        className="btn btn-block"
                        style={{ background: 'transparent', color: '#333', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '10px' }}
                    >
                        <FaTasks /> All Tasks
                    </button>
                </li>
                <li style={{ marginBottom: '10px' }}>
                    <button
                        onClick={() => setFilter('Completed')}
                        className="btn btn-block"
                        style={{ background: 'transparent', color: '#333', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '10px' }}
                    >
                        <FaCheck /> Completed
                    </button>
                </li>
                <li style={{ marginBottom: '10px' }}>
                    <button
                        onClick={() => setFilter('Pending')}
                        className="btn btn-block"
                        style={{ background: 'transparent', color: '#333', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '10px' }}
                    >
                        <FaHourglassHalf /> Pending
                    </button>
                </li>
                <li style={{ marginTop: '50px' }}>
                    <button
                        onClick={onLogout}
                        className="btn btn-block btn-danger"
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                    >
                        <FaSignOutAlt /> Logout
                    </button>
                </li>
            </ul>
        </div>
    );
}

export default Sidebar;
