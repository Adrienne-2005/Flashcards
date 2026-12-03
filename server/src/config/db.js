import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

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

export async function DBConnect() {
    try {
        await pool.query('SELECT 1');
        console.log('SYSTEM :: Database connected as runtime user', res.rows[0])
    } catch (err) {
        console.error('SYSTEM ERROR :: Database connection failed:', err.message)
        process.exit(1);
    }
}

export function query(text, params) {
    return pool.query(text, params);
} 

export function getClient() {
    return pool.connect();
}

export { pool };