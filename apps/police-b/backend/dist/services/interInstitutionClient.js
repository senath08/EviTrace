import { query } from '../config/db.js';
function normalizeInstitutionId(id) {
    return id.trim().toUpperCase().replace(/-/g, '_');
}
async function resolvePeerTarget(targetInstitutionId) {
    const normalized = normalizeInstitutionId(targetInstitutionId);
    const dbRes = await query('SELECT api_url, api_key FROM institutions WHERE UPPER(REPLACE(institution_id, \'\', \'_\')) = $1', [normalized]);
    const envUrlKey = `${normalized}_API_URL`;
    const envUrl = process.env[envUrlKey]?.trim();
    const apiUrl = (dbRes.rows[0]?.api_url || envUrl || '').replace(/\/+$/, '');
    if (!apiUrl) {
        return null;
    }
    const apiKey = dbRes.rows[0]?.api_key || process.env.INTER_INSTITUTION_API_KEY || '';
    return { apiUrl, apiKey };
}
async function postToPeer(targetInstitutionId, path, payload) {
    const target = await resolvePeerTarget(targetInstitutionId);
    if (!target) {
        return {
            delivered: false,
            error: `No API URL configured for ${targetInstitutionId} (set ${normalizeInstitutionId(targetInstitutionId)}_API_URL or register in institutions table).`,
        };
    }
    try {
        const response = await fetch(`${target.apiUrl}${path}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Institution-Id': process.env.INSTITUTION_ID || 'POLICE_A',
                ...(target.apiKey ? { 'X-Api-Key': target.apiKey } : {}),
            },
            body: JSON.stringify(payload),
        });
        if (!response.ok) {
            const text = await response.text().catch(() => '');
            return {
                delivered: false,
                status: response.status,
                error: `Peer responded ${response.status}: ${text}`,
            };
        }
        return { delivered: true, status: response.status };
    }
    catch (err) {
        return {
            delivered: false,
            error: err instanceof Error ? err.message : 'Network error reaching peer',
        };
    }
}
export async function notifyPeerTransferInitiated(toInstitutionId, payload) {
    return postToPeer(toInstitutionId, '/api/inter-institution/transfers/notify', payload);
}
export async function notifyPeerTransferAcknowledged(fromInstitutionId, payload) {
    return postToPeer(fromInstitutionId, '/api/inter-institution/transfers/acknowledge', payload);
}
//# sourceMappingURL=interInstitutionClient.js.map