const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const USERS_FILE = path.join(__dirname, 'users.json');

app.use(cors());
app.use(bodyParser.json());

// Helper to read users
const readUsers = () => {
    if (!fs.existsSync(USERS_FILE)) {
        return [];
    }
    const data = fs.readFileSync(USERS_FILE);
    return JSON.parse(data);
};

// Helper to write users
const writeUsers = (users) => {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

// Signup Endpoint
app.post('/api/signup', (req, res) => {
    const { fullName, phone, email, password, company, agency } = req.body;

    if (!fullName || !email || !password) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    const users = readUsers();

    // Check if user exists
    if (users.find(u => u.email === email)) {
        return res.status(409).json({ message: 'User already exists' });
    }

    const newUser = {
        id: Date.now().toString(),
        fullName,
        phone,
        email,
        password, // In a real app, hash this!
        company,
        agency
    };

    users.push(newUser);
    writeUsers(users);

    res.status(201).json({ message: 'User created successfully', user: newUser });
});

// Login Endpoint
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    const users = readUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Return user without password
        const { password, ...userWithoutPassword } = user;
        res.json({ message: 'Login successful', user: userWithoutPassword });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

// Profile Endpoint (Optional, for verification)
app.get('/api/profile', (req, res) => {
    // In a real app, verify token here. 
    // For now, we rely on the client sending the user info or just testing connectivity.
    res.json({ message: "Backend is running" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
