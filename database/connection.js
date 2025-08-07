// database/connection.js
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Caminho para o banco
const databasePath = join(__dirname, 'banco.db');

// Cria a conexão
const db = new Database(databasePath);

// Configurações opcionais para melhor performance
db.pragma('journal_mode = WAL');
db.pragma('synchronous = NORMAL');

export default db;