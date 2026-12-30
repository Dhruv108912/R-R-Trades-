const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '../../.env') });

const { getDB, execQuery, queryOne } = require('../config/db');
const migrate = require('./migrate');

async function seed() {
  console.log('Seeding database with sample data...');
  try {
    await migrate();

    const seedPath = path.join(__dirname, '../../../database/seed.sql');
    if (!fs.existsSync(seedPath)) {
      throw new Error(`Seed file not found at ${seedPath}`);
    }

    const seedSql = fs.readFileSync(seedPath, 'utf8');

    // Check if categories table is already populated
    const check = await queryOne('SELECT COUNT(*) as count FROM categories');
    if (check && check.count > 0) {
      console.log('Database already contains data. Skipping seed SQL insertion.');
    } else {
      await execQuery(seedSql);
      console.log('✓ Seed data inserted successfully.');
    }
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

if (require.main === module) {
  seed();
}

module.exports = seed;
