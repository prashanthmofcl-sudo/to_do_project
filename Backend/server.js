// server.js
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');
require('dotenv').config();
const app = express();
// Middleware
app.use(cors());           
// Allow cross-origin requests  
app.use(express.json());   // Parse JSON request bodies
// Connect to MongoDB
connectDB();
// Routes
app.use('/api/tasks', taskRoutes);
// 404 handler (no matching route)
app.use((req, res) => {
res.status(404).json({ success: false, message: 'Route not found' });
});
// Global error handler (must have 4 parameters)
app.use(errorHandler);
// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});