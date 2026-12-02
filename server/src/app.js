import express from 'express';

const app = express();
const PORT = 5001;

app.get("/", function(req, res) {
    res.send("Hello, Express!");
});

app.listen(PORT, function() {
    console.log(`Server is running on http://localhost:${PORT}`);
})