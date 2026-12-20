export type StationRole = 'ADMIN' | 'SUPERVISOR' | 'OFFICER' | 'TREASURY';
export interface SessionPayload {
    sub: string;
    username: string;
    role: StationRole;
    institutionId: string;
    exp: number;
}
export declare function hashPassword(password: string): string;
export declare function verifyPassword(password: string, storedHash: string): boolean;
export declare function signSessionToken(payload: Omit<SessionPayload, 'exp'>): string;
export declare function verifySessionToken(token: string): SessionPayload | null;
