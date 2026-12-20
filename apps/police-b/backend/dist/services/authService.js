import crypto from 'node:crypto';
function getAuthSecret() {
    return (process.env.AUTH_SECRET ||
        process.env.SIGNING_SECRET ||
        `evitrace-auth-${process.env.INSTITUTION_ID || 'POLICE_A'}`);
}
export function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
}
export function verifyPassword(password, storedHash) {
    const [salt, keyHex] = storedHash.split(':');
    if (!salt || !keyHex)
        return false;
    const derived = crypto.scryptSync(password, salt, 64);
    const keyBuf = Buffer.from(keyHex, 'hex');
    if (derived.length !== keyBuf.length)
        return false;
    return crypto.timingSafeEqual(derived, keyBuf);
}
export function signSessionToken(payload) {
    const fullPayload = {
        ...payload,
        exp: Math.floor(Date.now() / 1000) + 60 * 60 * 12, // 12 hours
    };
    const encoded = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
    const sig = crypto
        .createHmac('sha256', getAuthSecret())
        .update(encoded)
        .digest('base64url');
    return `${encoded}.${sig}`;
}
export function verifySessionToken(token) {
    const [encoded, sig] = token.split('.');
    if (!encoded || !sig)
        return null;
    const expectedSig = crypto
        .createHmac('sha256', getAuthSecret())
        .update(encoded)
        .digest('base64url');
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
        return null;
    }
    try {
        const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
        if (parsed.exp < Math.floor(Date.now() / 1000)) {
            return null;
        }
        return parsed;
    }
    catch {
        return null;
    }
}
//# sourceMappingURL=authService.js.map