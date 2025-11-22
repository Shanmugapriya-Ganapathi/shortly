import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export interface Link {
  code: string;
  target_url: string;
  clicks: number;
  last_clicked: Date | null;
  created_at: Date;
}

let dbInitialized = false;

export async function initDatabase() {
  if (dbInitialized) return;
  
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS links (
        code VARCHAR(8) PRIMARY KEY,
        target_url TEXT NOT NULL,
        clicks INTEGER DEFAULT 0,
        last_clicked TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    await sql`
      CREATE INDEX IF NOT EXISTS idx_links_created_at ON links(created_at)
    `;
    
    dbInitialized = true;
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}

async function ensureInitialized() {
  if (!dbInitialized) {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL environment variable is not set');
    }
    await initDatabase();
  }
}

export async function createLink(code: string, targetUrl: string): Promise<Link> {
  await ensureInitialized();
  const result = await sql`
    INSERT INTO links (code, target_url, clicks, last_clicked)
    VALUES (${code}, ${targetUrl}, 0, NULL)
    RETURNING code, target_url, clicks, last_clicked, created_at
  `;
  return result[0] as Link;
}

export async function getLinkByCode(code: string): Promise<Link | null> {
  await ensureInitialized();
  const result = await sql`
    SELECT code, target_url, clicks, last_clicked, created_at
    FROM links
    WHERE code = ${code}
  `;
  return result[0] as Link | null;
}

export async function getAllLinks(): Promise<Link[]> {
  await ensureInitialized();
  const result = await sql`
    SELECT code, target_url, clicks, last_clicked, created_at
    FROM links
    ORDER BY created_at DESC
  `;
  return result as Link[];
}

export async function incrementClick(code: string): Promise<void> {
  await ensureInitialized();
  await sql`
    UPDATE links
    SET clicks = clicks + 1,
        last_clicked = CURRENT_TIMESTAMP
    WHERE code = ${code}
  `;
}

export async function deleteLink(code: string): Promise<boolean> {
  await ensureInitialized();
  const result = await sql`
    DELETE FROM links
    WHERE code = ${code}
    RETURNING code
  `;
  return result.length > 0;
}

export { sql };

