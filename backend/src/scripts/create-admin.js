const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '../../.env') });

const bcrypt = require('bcryptjs');
const { getDB, queryOne, runQuery } = require('../config/db');
const migrate = require('./migrate');

async function createAdmin() {
  try {
    await migrate();

    const username = process.env.ADMIN_USERNAME || 'admin';
    const email = process.env.ADMIN_EMAIL || 'admin@rrtraders.com';
    const password = process.env.ADMIN_PASSWORD || 'AdminPass123!';

    console.log(`Checking admin account (${username})...`);

    const existing = await queryOne('SELECT id FROM users WHERE username = ? OR email = ?', [username, email]);
    if (existing) {
      console.log(`✓ Admin user '${username}' already exists.`);
      return;
    }

    const rounds = parseInt(process.env.BCRYPT_ROUNDS || '10', 10);
    const hash = await bcrypt.hash(password, rounds);

    await runQuery(`
      INSERT INTO users (username, email, password_hash, role)
      VALUES (?, ?, ?, 'admin')
    `, [username, email, hash]);

    console.log('----------------------------------------------------');
    console.log('✓ Administrator account created successfully!');
    console.log(`  Username: ${username}`);
    console.log(`  Email:    ${email}`);
    console.log(`  Password: ${password}`);
    console.log('----------------------------------------------------');
  } catch (err) {
    console.error('Failed to create admin account:', err);
    process.exit(1);
  }
}

if (require.main === module) {
  createAdmin();
}

module.exports = createAdmin;
