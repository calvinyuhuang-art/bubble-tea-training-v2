import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Local SQLite persistence for MVP/client-machine deployment.
// This database file stores app data on the local machine.
const dataDirectory = path.resolve(__dirname, '../../data');
export const databasePath = path.join(dataDirectory, 'bubble-tea-training.db');

mkdirSync(dataDirectory, { recursive: true });

const database = new Database(databasePath);
database.pragma('journal_mode = WAL');

export default database;
