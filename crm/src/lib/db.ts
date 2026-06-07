import { execSync } from 'child_process';

export function query<T>(sql: string): T {
  try {
    const output = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`, { encoding: 'utf8' });
    return JSON.parse(output) as T;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

export function execute(sql: string): void {
  try {
    execSync(`team-db "${sql.replace(/"/g, '\\"')}"`, { encoding: 'utf8' });
  } catch (error) {
    console.error('Database execution error:', error);
    throw error;
  }
}
