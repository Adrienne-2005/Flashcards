import express from 'express';
import cors from "cors";
import 'dotenv/config';
import { DBConnect, DBDisconnect } from './src/config/db.js';

const app = express();
const PORT = Number(process.env.SERVER_PORT ?? 5001);
const SHUTDOWN_TIMEOUT_MS = 10000;

let server = null;
let isShuttingDown = false;

const corsOptions = {
    origin: process.env.CLIENT_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-type', 'Authorization'],
    credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json({limit: '10mb'}));

app.get("/", function(req, res) {
    res.send("Hello, world!");
});

app.get("/api/health", function(req, res) {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    })
})

async function gracefulShutdown(signal) {
    if (isShuttingDown === true) {
        return;
    }

    isShuttingDown = true;
    console.log(`SYSTEM :: Received ${signal}. Graceful shutdown initiated.`)

    const forceExitTimer = setTimeout(function() {
        console.error(`SYSTEM ERROR :: Shutdown timed out after ${SHUTDOWN_TIMEOUT_MS}ms. Forcing exit.`);
        process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forceExitTimer.unref();

    if (server && server.listening) {
        try {
            await new Promise(function(resolve, reject) {
                server.close(function(err) {
                    if (err) {
                        reject(err);
                        return;
                    }
                    resolve();
                });
            });
            console.log('SYSTEM :: Server closed successfully.');

        } catch (err) {
            console.error('SYSTEM ERROR :: Error closing server:', err);
            process.exitCode = 1;

        }
    }

    try {
        await DBDisconnect();
    } catch (err) {
        console.error('SYSTEM ERROR :: Error closing database pool:', err.message);
        process.exitCode = 1;
    }

    console.log(`SYSTEM :: Shutdown cleanup finished (exit code: ${process.exitCode ?? 0}).`);
};

async function startServer() {
    try {
        await DBConnect();
        await new Promise(function(resolve, reject) {
            server = app.listen(PORT, function(err) {
                if (err) {
                    reject(err);
                    return;
                }
                console.log(`SYSTEM :: Server is running on http://localhost:${PORT}`);
                resolve();
            });
        });

        process.on('SIGINT', gracefulShutdown);
        process.on('SIGTERM', gracefulShutdown);

    } catch (err) {
        console.error('SYSTEM ERROR :: Server startup failed:', err.message);
        process.exitCode = 1;

        try {
            await DBDisconnect();
        } catch (cleanupErr) {
            console.error('SYSTEM ERROR :: Startup cleanup failed:', cleanupErr.message);
        }
    };
};

startServer();
