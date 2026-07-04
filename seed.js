const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');

const db = new Database('./dev.db');

const email = 'admin@meditech.com';
const passwordHash = bcrypt.hashSync('password123', 10);
const id = 'admin-user-id';
const name = 'System Admin';

// Check if user exists
const stmt = db.prepare('SELECT * FROM User WHERE email = ?');
const user = stmt.get(email);

if (user) {
  const updateStmt = db.prepare('UPDATE User SET role = "ADMIN", password = ? WHERE email = ?');
  updateStmt.run(passwordHash, email);
  console.log('Admin user updated');
} else {
  const insertStmt = db.prepare(`
    INSERT INTO User (id, name, email, password, role, updatedAt)
    VALUES (?, ?, ?, ?, 'ADMIN', datetime('now'))
  `);
  insertStmt.run(id, name, email, passwordHash);
  console.log('Admin user created');
}

db.close();
