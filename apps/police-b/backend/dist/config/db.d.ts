import { type QueryResult, type QueryResultRow } from 'pg';
declare const pool: import("pg").Pool;
export declare const query: <T extends QueryResultRow = QueryResultRow>(text: string, params?: unknown[]) => Promise<QueryResult<T>>;
export { pool };
