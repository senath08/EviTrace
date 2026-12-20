import pg from 'pg';
const { Pool } = pg;
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : false,
});
pool.on('error', (err) => {
    console.error(`[${process.env.INSTITUTION_ID}] Unexpected PostgreSQL error: `, err);
});
export const query = (text, params) => {
    return pool.query(text, params);
};
export { pool };
//# sourceMappingURL=db.js.map