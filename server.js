const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000; // Changed to 5000 to avoid conflict with React dev server

// Middleware
app.use(cors()); // Enable CORS for React frontend
app.use(express.json());

// Serve static files from React build (for production)
app.use(express.static(path.join(__dirname, 'client/build')));

// API Routes
app.get('/api/hello', (req, res) => {
  res.json({
    message: 'Hello from Node.js API!',
    timestamp: new Date().toISOString(),
    status: 'success'
  });
});

app.get('/api/users', (req, res) => {
  const users = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', age: 25 },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', age: 30 },
    { id: 3, name: 'Carol Davis', email: 'carol@example.com', age: 28 }
  ];
  
  res.json({
    users: users,
    count: users.length,
    status: 'success'
  });
});

app.post('/api/users', (req, res) => {
  const { name, email, age } = req.body;
  
  if (!name || !email || !age) {
    return res.status(400).json({
      error: 'Missing required fields: name, email, and age are required',
      status: 'error'
    });
  }
  
  const newUser = {
    id: Date.now(),
    name,
    email,
    age: parseInt(age),
    createdAt: new Date().toISOString()
  };
  
  res.status(201).json({
    message: 'User created successfully',
    user: newUser,
    status: 'success'
  });
});

app.get('/api/time', (req, res) => {
  res.json({
    currentTime: new Date().toISOString(),
    timezone: 'UTC',
    status: 'success'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    status: 'error'
  });
});

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    error: 'API endpoint not found',
    status: 'error'
  });
});

// Serve React app for all other routes (production)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build/index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Backend server is running on http://localhost:${PORT}`);
  console.log(`📱 API endpoints available at http://localhost:${PORT}/api/*`);
  console.log(`🌐 React frontend will run on http://localhost:3000`);
  console.log(`🔧 Run 'npm run dev' to start both frontend and backend`);
});
