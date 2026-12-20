import { type CardanoDeploymentConfig } from "./types.js";
import type { EvidenceState, InstitutionRegistryState, TransactionStatus } from "./audit-types.js";
export declare class CardanoQueryError extends Error {
    readonly kind: "NOT_FOUND" | "INCONSISTENT" | "INCOMPLETE" | "UNAVAILABLE";
    constructor(kind: "NOT_FOUND" | "INCONSISTENT" | "INCOMPLETE" | "UNAVAILABLE", message: string);
}
export interface CardanoQueryOptions {
    projectId: string;
    deployment: CardanoDeploymentConfig;
    minimumConfirmations?: number;
}
export declare class CardanoQueryClient {
    private readonly provider;
    private readonly projectId;
    private readonly baseUrl;
    readonly deployment: CardanoDeploymentConfig;
    private readonly minimumConfirmations;
    constructor(options: CardanoQueryOptions);
    private request;
    private requestPages;
    private validateEvidenceAsset;
    private resolveInstitution;
    private fetchSingletonState;
    private decodeEvidenceState;
    getEvidence(assetUnit: string): Promise<EvidenceState>;
    getCurrentCustodian(assetUnit: string): Promise<{
        institutionId: string;
        treasury: string;
    }>;
    getPendingTransfer(assetUnit: string): Promise<{
        assetUnit: string;
        fromInstitutionId: string;
        toInstitutionId: string;
        recipientTreasury: string;
        transactionId: string;
        version: bigint;
    } | null>;
    getInstitutionRegistry(institutionId: string): Promise<InstitutionRegistryState>;
    getCurrentSupervisor(institutionId: string): Promise<{
        institutionId: string;
        supervisor: string;
        version: bigint;
    }>;
    getTransactionStatus(transactionId: string): Promise<TransactionStatus>;
    getHistoricalEvidenceStates(assetUnit: string): Promise<EvidenceState[]>;
}
