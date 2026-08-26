import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

export async function backupSqlite() {
  const dbPath = path.resolve(process.cwd(), 'dev.db');
  if (!fs.existsSync(dbPath)) {
    throw new Error(`SQLite database file not found at ${dbPath}`);
  }

  console.log(`[Backup] Reading SQLite database from: ${dbPath}`);
  const db = new Database(dbPath, { readonly: true });

  const backupDir = path.resolve(process.cwd(), 'backups');
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const timestampedBackupFile = path.join(backupDir, `sqlite_backup_${timestamp}.json`);
  const canonicalBackupFile = path.join(backupDir, 'backup_sqlite_data.json');

  try {
    const tables = ['User', 'Product', 'Inquiry', 'SavedProduct', 'PasswordResetToken', 'Newsletter'];
    const backupData: Record<string, any[]> = {};
    const stats: Record<string, number> = {};

    for (const table of tables) {
      try {
        const rows = db.prepare(`SELECT * FROM "${table}"`).all();
        backupData[table] = rows;
        stats[table] = rows.length;
        console.log(`[Backup] Table "${table}": exported ${rows.length} records`);
      } catch (tableErr: any) {
        console.warn(`[Backup] Table "${table}" could not be queried (may not exist yet):`, tableErr.message);
        backupData[table] = [];
        stats[table] = 0;
      }
    }

    const payload = {
      meta: {
        exportedAt: new Date().toISOString(),
        source: 'dev.db',
        totalTables: Object.keys(backupData).length,
        stats
      },
      data: backupData
    };

    const jsonContent = JSON.stringify(payload, null, 2);
    fs.writeFileSync(timestampedBackupFile, jsonContent, 'utf-8');
    fs.writeFileSync(canonicalBackupFile, jsonContent, 'utf-8');

    console.log(`[Backup] Successfully saved timestamped backup to: ${timestampedBackupFile}`);
    console.log(`[Backup] Successfully saved canonical backup to: ${canonicalBackupFile}`);
    console.log(`[Backup] Summary:`, JSON.stringify(stats, null, 2));

    return { timestampedBackupFile, canonicalBackupFile, stats };
  } finally {
    db.close();
  }
}

if (require.main === module) {
  backupSqlite().catch(err => {
    console.error('[Backup Error]', err);
    process.exit(1);
  });
}
