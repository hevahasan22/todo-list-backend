// db-test.js
const pool = require('./db');

async function test() {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS result');
    console.log('✅ Connected to DB! Result:', rows);
  } catch (err) {
    console.error('❌ Connection failed:', err.message);
  }
}

test();
