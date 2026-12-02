import { Pool, Client } from 'pg';

if(!process.env.RUNTIME_DATABASE_URL) {
    throw new Error('SYSTEM ERROR :: RUNTIME_DATABASE_URL is missing in .env')
};

const pool = new Pool({
    connectionString: process.env.RUNTIME_DATABASE_URL,
    max: 25,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
});

pool.on('error', function(err) {
    console.error('SYSTEM ERROR :: Unexpected PostgreSQL pool error:', err)
})

const res = await pool.query('SELECT NOW()');
console.log(res.rows[0]);