import { createPool } from 'mysql2/promise';
import 'dotenv/config';
// Crear un pool de conexiones
// const { createPool } = require('mysql2/promise');
const pool = createPool({
  host: process.env.DATABASE_HOST,
  port: process.env.DATABASE_PORT,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME
});

export default pool;