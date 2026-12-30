const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let dbInstance = null;

async function getDB() {
  if (dbInstance) return dbInstance;

  const dbDir = path.join(__dirname, '../../data');
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  const dbPath = process.env.DB_FILE || path.join(dbDir, 'rr_traders.db');

  dbInstance = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  await dbInstance.exec('PRAGMA foreign_keys = ON;');
  return dbInstance;
}

async function queryAll(sql, params = []) {
  const db = await getDB();
  return db.all(sql, params);
}

async function queryOne(sql, params = []) {
  const db = await getDB();
  return db.get(sql, params);
}

async function runQuery(sql, params = []) {
  const db = await getDB();
  return db.run(sql, params);
}

async function execQuery(sql) {
  const db = await getDB();
  return db.exec(sql);
}

module.exports = {
  getDB,
  queryAll,
  queryOne,
  runQuery,
  execQuery
};
