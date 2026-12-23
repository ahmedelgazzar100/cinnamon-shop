import pg from "pg";
import "dotenv/config";
// pg.types.setTypeParser(1082, (val: string) => val);
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
export default db;
