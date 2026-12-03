import express from 'express';
import cors from "cors";
import 'dotenv/config';
import pg from 'pg';


const app = express();
const PORT = 5001;
const dbHost = process.env.DB_HOST;
const corsOptions = {
    origin: ['http://localhost:5173/'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-type', 'Authorization'],
    credentials: true,
};
const pool = new pg.Pool({
    connectionString: process.env.RUNTIME_DATABASE_URL,
});

pool.on('error', function(err) {
    console.error('SYSTEM ERROR :: Missing DATABASE_URL in server/.env', err);
});

async function DBConnect() {
    try {
        const res = await pool.query('SELECT current_user, current_database()');
        // console.log('SYSTEM :: Database connected as runtime user', res.rows[0])
        console.log(res);
    } catch (err) {
        console.error('SYSTEM ERROR :: Database connection failed:', err)
        process.exit(1);
    }
}

app.use(cors(corsOptions));
app.use(express.json({limit: '10mb'}));

app.get("/", function(req, res) {
    res.send("Hello, Niggers!");
});

app.get("/api/health", function(req, res) {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    })
})

async function startServer() {
    await DBConnect();
    app.listen(PORT, function() {
        console.log(`SYSTEM :: Server is running on http://localhost:${PORT}`);
    });
}

if (!dbHost) {
    throw new Error('SYSTEM ERROR :: Missing DATABASE_URL in server/.env')
}

startServer();
