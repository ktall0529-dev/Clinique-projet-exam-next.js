import mysql from 'mysql2/promise';

// Utilisation d'un pool pour optimiser les performances
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'clinique_db',
  waitForConnections: true,
  connectionLimit: 10, // Nombre max de connexions simultanées
  queueLimit: 0
});

export default pool;

