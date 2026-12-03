
const express = require('express');
const connectDB = require('./config/db');
const helmet=require('helmet')
const app = express();
const cors=require('cors')
const cookieParser=require('cookie-parser')
const errorHandler=require('./middleware/errorMiddleware');

require('dotenv').config();

app.use(helmet())
app.use(cors({
    origin:['http://localhost:5173','http://localhost:5174']
}))
app.use(cookieParser())

app.use(express.json());//accessing data from req it will convert raw data into json format
app.use('/auth',require('./routes/authRoutes'))


app.use('/tasks', require('./routes/taskRoutes'));

app.use('/api',require('./routes/uploadRoutes'));

app.use('/ai',require('./routes/aiRoutes'))


app.get('/', (req, res) => {
    res.send("Get API working");
});

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get API working");
});

app.use(errorHandler);

const startServer = async () => {
    try {
        await connectDB();
        app.listen(3000, () => {
            console.log('Server running on port 3000');
        });
    } catch (error) {
        console.error('Failed to connect to the database:', error);
        process.exitCode = 1;
    }
};

startServer();
