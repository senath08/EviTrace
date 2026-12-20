import { query } from '../config/db.js';
import { verifySessionToken } from '../services/authService.js';
export async function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';
    if (!token) {
        res.status(401).json({ error: 'Authentication required. Please log in.' });
        return;
    }
    const decoded = verifySessionToken(token);
    if (!decoded) {
        res.status(401).json({ error: 'Invalid or expired session token.' });
        return;
    }
    const userRes = await query(`SELECT user_id, username, full_name, role, bound_key_hash, is_active
     FROM station_users
     WHERE user_id = $1`, [decoded.sub]);
    const user = userRes.rows[0];
    if (!user || !user.is_active) {
        res.status(403).json({ error: 'User account is disabled or not found.' });
        return;
    }
    req.stationUser = user;
    next();
}
export function requireRole(...allowedRoles) {
    return (req, res, next) => {
        if (!req.stationUser) {
            res.status(401).json({ error: 'Authentication required.' });
            return;
        }
        if (!allowedRoles.includes(req.stationUser.role)) {
            res.status(403).json({
                error: `Access denied for role ${req.stationUser.role}. Required: ${allowedRoles.join(' or ')}.`,
            });
            return;
        }
        next();
    };
}
//# sourceMappingURL=authMiddleware.js.map