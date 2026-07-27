const fs = require('fs');
const path = require('path');
const db = require('../config/db');

async function initDatabase() {
    try {
        console.log('🚀 Initializing PostgreSQL Database...');

        const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
        console.log('📜 Executing Schema SQL DDL...');
        await db.query(schemaSql);

        const seedSql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
        console.log('🌱 Executing Seed Data SQL...');
        await db.query(seedSql);

        console.log('✅ PostgreSQL Database Initialized Successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Failed to initialize PostgreSQL Database:', error.message);
        console.error(error);
        process.exit(1);
    }
}

initDatabase();
