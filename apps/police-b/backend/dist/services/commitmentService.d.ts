import type { PoolClient } from 'pg';
export declare function computeSaltedCommitment(domain: string, payload: Record<string, unknown>, saltHex?: string): {
    commitment: string;
    salt: string;
};
export declare function persistentCommitmentOpening(client: PoolClient, params: {
    evidenceId: string;
    eventId: string | null;
    commitmentType: 'CASE_LINK' | 'EVIDENCE' | 'EVENT';
    canonicalPayload: Record<string, unknown>;
    salt: string;
    commitment: string;
}): Promise<void>;
