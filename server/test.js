// ! BOILERPLATE FOR ROOT IN CASE TO CHECK IF THE DATABASE IS CONNECTED SUCCESSFULY
// Run node test.js to check port and some other checks needed wanted to know
// make sure to locate {path_root}/server

import express from 'express';
import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;
const app = express();
const pool = new Pool();

async function DBConnect() {
    try {
        const res = await pool.query('SELECT current_user, current_database()');
        console.log('SYSTEM :: Database connected as runtime user', res.rows[0])
        console.log(res);
    } catch (err) {
        console.error('SYSTEM ERROR :: Database connection failed:', err)
        process.exit(1);
    }
}

const server = app.listen(process.env.SERVER_PORT || 5001, function() {
    const { port } = server.address();
    console.log(`Express running on port ${port}`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error('Port is already in use');
    }
});
