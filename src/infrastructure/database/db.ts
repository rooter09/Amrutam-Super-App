import {open} from '@op-engineering/op-sqlite';
import type {DB, SQLBatchTuple} from '@op-engineering/op-sqlite';

import {DatabaseError} from '@/infra/errors';
import {Logger} from '@/infra/logger/Logger';

import {MIGRATION_001, MIGRATION_002, MIGRATION_003, MIGRATION_004} from './migrations';

interface Migration {
  version: number;
  sql: string;
}

const MIGRATIONS: Migration[] = [
  {version: 1, sql: MIGRATION_001},
  {version: 2, sql: MIGRATION_002},
  {version: 3, sql: MIGRATION_003},
  {version: 4, sql: MIGRATION_004},
];

const DB_NAME = 'amrutam.db';

let dbInstance: DB | null = null;

const WORD_BOUNDARY_FLAGS = 'gi';

function countWholeWord(text: string, word: string): number {
  const pattern = new RegExp(`\\b${word}\\b`, WORD_BOUNDARY_FLAGS);
  return (text.match(pattern) ?? []).length;
}

/**
 * Splits a migration file into individual statements on `;`, except inside
 * `CREATE TRIGGER ... BEGIN ... END;` bodies (which contain their own internal
 * semicolons) — those are kept as one statement by tracking BEGIN/END balance.
 */
function toStatements(sql: string): string[] {
  const cleaned = sql
    .split('\n')
    .filter(line => !line.trim().startsWith('--'))
    .join('\n');

  const fragments = cleaned.split(';');
  const statements: string[] = [];
  let buffer = '';
  let openBlocks = 0;

  for (const fragment of fragments) {
    buffer += buffer.length > 0 ? `;${fragment}` : fragment;
    openBlocks += countWholeWord(fragment, 'BEGIN') - countWholeWord(fragment, 'END');

    if (openBlocks <= 0) {
      const statement = buffer.trim();
      if (statement.length > 0) statements.push(statement);
      buffer = '';
      openBlocks = 0;
    }
  }

  return statements;
}

function getUserVersion(db: DB): number {
  const result = db.executeSync('PRAGMA user_version;');
  const value = result.rows[0]?.user_version;
  return typeof value === 'number' ? value : 0;
}

async function runMigrations(db: DB): Promise<void> {
  const currentVersion = getUserVersion(db);

  for (const migration of MIGRATIONS) {
    if (migration.version <= currentVersion) continue;

    try {
      const batch: SQLBatchTuple[] = toStatements(migration.sql).map(statement => [statement]);
      await db.executeBatch(batch);
      db.executeSync(`PRAGMA user_version = ${migration.version};`);
    } catch (error) {
      throw new DatabaseError(`Migration ${migration.version} failed: ${String(error)}`);
    }
  }
}

export async function getDb(): Promise<DB> {
  if (dbInstance) return dbInstance;

  const db = open({name: DB_NAME});
  db.executeSync('PRAGMA journal_mode = WAL;');
  db.executeSync('PRAGMA foreign_keys = ON;');
  await runMigrations(db);

  dbInstance = db;
  Logger.info('DB', 'Database initialized', {userVersion: getUserVersion(db)});
  return dbInstance;
}
