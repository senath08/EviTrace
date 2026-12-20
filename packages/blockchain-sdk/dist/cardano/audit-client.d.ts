import { CardanoQueryClient, type CardanoQueryOptions } from "./queries.js";
import type { EvidenceHistoryEntry, CustodyHistoryEntry, EvidenceAuditResult, CommitmentVerificationResult } from "./audit-types.js";
export interface EventCommitmentVerificationInput {
    assetUnit: string;
    transactionId: string;
    eventCommitment: string;
}
export interface ReportCommitmentVerificationInput {
    assetUnit: string;
    reportCommitment: string;
}
export interface EvidenceIntegrityVerificationInput {
    assetUnit: string;
    evidenceCommitment: string;
}
export declare class CardanoAuditClient extends CardanoQueryClient {
    constructor(options: CardanoQueryOptions);
    getEvidenceHistory(assetUnit: string): Promise<EvidenceHistoryEntry[]>;
    getCustodyHistory(assetUnit: string): Promise<CustodyHistoryEntry[]>;
    verifyEvidenceIntegrity(input: EvidenceIntegrityVerificationInput): Promise<CommitmentVerificationResult>;
    verifyEventCommitment(input: EventCommitmentVerificationInput): Promise<CommitmentVerificationResult>;
    verifyReportCommitment(input: ReportCommitmentVerificationInput): Promise<CommitmentVerificationResult>;
    auditEvidence(assetUnit: string): Promise<EvidenceAuditResult>;
}
export declare function createCardanoAuditClient(options: CardanoQueryOptions): CardanoAuditClient;
