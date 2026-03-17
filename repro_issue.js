const axios = require('axios');

const API_URL = 'http://localhost:5001/api';

async function testAddTask() {
    try {
        // 1. Register/Login
        let token;
        try {
            const loginRes = await axios.post(`${API_URL}/auth/login`, {
                email: 'test@example.com',
                password: 'password123'
            });
            token = loginRes.data.token;
            console.log('Logged in successfully');
        } catch (e) {
            console.log('Login failed, trying register...');
            const registerRes = await axios.post(`${API_URL}/auth/register`, {
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123'
            });
            token = registerRes.data.token;
            console.log('Registered successfully');
        }

        // 2. Add Task
        const taskData = {
            title: 'Test Task from Script',
            description: 'This is a test task',
            priority: 'High'
        };

        const config = {
            headers: { Authorization: `Bearer ${token}` }
        };

        const createRes = await axios.post(`${API_URL}/tasks`, taskData, config);
        console.log('Task Created:', createRes.data);

        // 3. Verify Status
        if (createRes.data.status !== 'Pending') {
            console.error('ERROR: Task created but status is', createRes.data.status);
        } else {
            console.log('SUCCESS: Task created with Pending status');
        }

    } catch (error) {
        console.error('Test Failed:', error.response ? error.response.data : error.message);
    }
}

testAddTask();
