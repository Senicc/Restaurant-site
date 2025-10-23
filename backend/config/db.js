const mysql = require('mysql2');
require('dotenv').config();

// Créer le pool de connexions
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'restaurant_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Convertir en promesses pour async/await
const promisePool = pool.promise();

// Tester la connexion
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Erreur de connexion à MySQL:', err.message);
    return;
  }
  console.log('✅ Connecté à MySQL avec succès!');
  connection.release();
});

module.exports = promisePool;