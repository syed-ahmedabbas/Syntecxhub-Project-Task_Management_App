const express = require('express');
const app = express();
require('dotenv').config();
require('./Models/db');
const PORT = process.env.PORT || 8080;
const TaskRouter = require('./Routes/TaskRouter');
const AuthRouter = require('./Routes/AuthRouter');
const bodyParser = require('body-parser');
const cors = require('cors');

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('Task Manager API is running');
});

// Auth Routes
app.use('/auth', AuthRouter);
app.use('/api/auth', AuthRouter);

// Task Routes
app.use('/tasks', TaskRouter);
app.use('/api/tasks', TaskRouter);

// Local development server listener
app.listen(PORT, () => {
    console.log(`Server is running on PORT=${PORT}`);
});

// ADD THIS LINE FOR VERCEL:
module.exports = app;