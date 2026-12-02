import express from 'express';
import cors from "cors";

const app = express();
const PORT = 5001;

const corsOptions = {
    origin: ['http://localhost:5173/'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-type', 'Authorization'],
    credentials: true,
};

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

app.listen(PORT, function() {
    console.log(`Server is running on http://localhost:${PORT}`);
});