export declare function notifyPeerTransferInitiated(toInstitutionId: string, payload: Record<string, unknown>): Promise<{
    delivered: boolean;
    status?: number;
    error?: string;
}>;
export declare function notifyPeerTransferAcknowledged(fromInstitutionId: string, payload: Record<string, unknown>): Promise<{
    delivered: boolean;
    status?: number;
    error?: string;
}>;
