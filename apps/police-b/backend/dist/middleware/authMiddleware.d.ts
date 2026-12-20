import type { NextFunction, Request, Response } from 'express';
import { type StationRole } from '../services/authService.js';
export interface AuthenticatedStationUser {
    user_id: string;
    username: string;
    full_name: string;
    role: StationRole;
    bound_key_hash: string | null;
    is_active: boolean;
}
declare global {
    namespace Express {
        interface Request {
            stationUser?: AuthenticatedStationUser;
        }
    }
}
export declare function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void>;
export declare function requireRole(...allowedRoles: StationRole[]): (req: Request, res: Response, next: NextFunction) => void;
