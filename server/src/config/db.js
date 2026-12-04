import 'dotenv/config';
import knex from 'knex';
import config from '../../knexfile.js'

const environment = process.env.NODE_ENV ?? 'development';
const dbConfig = config[environment];

if(!dbConfig) {
    throw new Error(`SYSTEM ERROR :: No database configuration found for environment: ${environment}`)
};

const db = knex(dbConfig);

export async function DBConnect() {
    try {
        const result = await db.raw('SELECT current_user, current_database()');
        console.log('SYSTEM :: Database connected as runtime user', result.rows[0]);
    } catch (err) {
        console.error('SYSTEM ERROR :: Database connection failed:', err.message);
        throw err;
    }
}

export async function DBDisconnect() {
    try {
        await db.destroy();
        console.log('SYSTEM :: Database connection pool closed successfully');
    } catch (err) {
        console.error('SYSTEM ERROR :: Database disconnection failed:', err.message);
        throw err;
    }
}

export { db };