import express from 'express';
import cors from "cors";

const app = express();
const PORT = 5001;

app.use(cors());
app.get("/", function(req, res) {
    res.send("Hello, Niggers!");
});

app.listen(PORT, function() {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.use(cors({
    origin: [`http://localhost:${PORT}`, 'http://localhost:5173/'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
}));