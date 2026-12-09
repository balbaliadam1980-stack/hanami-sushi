/**
 * @file pool.ts
 * @description Pool de connexions PostgreSQL et fonction de requête.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import pg from 'pg';
import { env } from '../config/env.ts';

// Les colonnes NUMERIC/BIGINT (ex. sum()) sont renvoyées en chaînes par défaut :
// on convertit bigint (OID 20) en nombre JavaScript.
pg.types.setTypeParser(20, (v) => Number(v));

export const pool = new pg.Pool({
  connectionString: env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
  options: '-c search_path=shop,public',
});

/** Exécute une requête paramétrée et renvoie les lignes typées. */
export async function query<T extends pg.QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const { rows } = await pool.query<T>(text, params);
  return rows;
}

/** Exécute `work` dans une transaction (COMMIT ou ROLLBACK automatique). */
export async function withTransaction<T>(
  work: (client: pg.PoolClient) => Promise<T>,
): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}
