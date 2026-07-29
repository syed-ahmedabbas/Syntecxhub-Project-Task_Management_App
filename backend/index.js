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

// Auth Routes (supports both /auth and /api/auth)
app.use('/auth', AuthRouter);
app.use('/api/auth', AuthRouter);

// Task Routes (supports both /tasks and /api/tasks)
app.use('/tasks', TaskRouter);
app.use('/api/tasks', TaskRouter);

app.listen(PORT, () => {
    console.log(`Server is running on PORT=${PORT}`);
});