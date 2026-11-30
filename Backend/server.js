
const express = require('express');
const connectDB = require('./config/db');
const helmet=require('helmet')
const app = express();
const errorHandler=require('./middleware/errorMiddleware');

require('dotenv').config();

app.use(helmet())
connectDB();

app.use(express.json());//accessing data from req it will convert raw data into json format

app.use('/tasks', require('./routes/taskRoutes'));

app.get('/', (req, res) => {
    res.send("Get API working");
});

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get API working");
});

app.use(errorHandler);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
