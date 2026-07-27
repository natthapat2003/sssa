const { Pool } = require('pg');
require('dotenv').config();

// PostgreSQL Connection Configuration
const pool = new Pool({
    connectionString: process.env.DATABASE_URL || `postgres://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

pool.on('connect', () => {
    console.log('🐘 Connected to PostgreSQL Database');
});

pool.on('error', (err) => {
    console.error('❌ PostgreSQL Unexpected Error:', err);
});

module.exports = {
    query: (text, params) => pool.query(text, params),
    pool
};
