#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/3aa8cff409e7264d5fa098cdce040215e74a75a715f04e68670927e75c73d02b/contract';
import endContract from '../../snapshots/3aa8cff409e7264d5fa098cdce040215e74a75a715f04e68670927e75c73d02b/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/de0326a8209b6a1a2663b6c532079b8e86f21dae6728979fa9cb63826a867b5e/contract';
import startContract from '../../snapshots/de0326a8209b6a1a2663b6c532079b8e86f21dae6728979fa9cb63826a867b5e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropTable({ schema: 'public', table: 'Post' }),
      this.dropTable({ schema: 'public', table: 'User' }),
      this.createTable({
        schema: 'public',
        table: 'BenchmarkRun',
        columns: [
          col('avgItlMs', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('evalCount', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('evalDuration', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('maxItlMs', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('minItlMs', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('model', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('prompt', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tps', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('ttftMs', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
