import type { EvidenceDatum, SupervisorRegistryDatum, OutputReference, EvidenceAssetId } from "./types.js";
export interface EvidenceState {
    assetId: EvidenceAssetId;
    assetUnit: string;
    address: string;
    outputReference: OutputReference;
    datum: EvidenceDatum;
    custodianInstitutionId: string;
    pendingRecipientInstitutionId: string | null;
}
export interface InstitutionRegistryState {
    institutionId: string;
    assetUnit: string;
    address: string;
    outputReference: OutputReference;
    datum: SupervisorRegistryDatum;
}
export type EvidenceEventType = "REGISTER_EVIDENCE" | "INITIATE_TRANSFER" | "ACCEPT_TRANSFER" | "ASSIGN_EXAMINER" | "RECORD_REPORT" | "UNKNOWN";
export interface EvidenceHistoryEntry {
    transactionId: string;
    version: bigint;
    eventType: EvidenceEventType;
    state: EvidenceState;
    previousState: EvidenceState | null;
}
export interface CustodyHistoryEntry {
    transactionId: string;
    version: bigint;
    eventType: "REGISTER_EVIDENCE" | "INITIATE_TRANSFER" | "ACCEPT_TRANSFER";
    fromInstitutionId: string | null;
    toInstitutionId: string;
}
export interface CommitmentVerificationResult {
    verified: boolean;
    expectedCommitment: string;
    observedCommitment: string | null;
}
export interface TransactionStatus {
    transactionId: string;
    status: "CONFIRMED" | "PENDING" | "FAILED" | "NOT_FOUND" | "UNABLE_TO_VERIFY";
    confirmations: number | null;
}
export type EvidenceAuditStatus = "VERIFIED" | "INCONSISTENT" | "INCOMPLETE" | "UNABLE_TO_VERIFY";
export interface EvidenceAuditCheck {
    name: string;
    passed: boolean;
    description: string;
}
export interface EvidenceAuditResult {
    assetUnit: string;
    status: EvidenceAuditStatus;
    currentState: EvidenceState | null;
    history: EvidenceHistoryEntry[];
    custodyHistory: CustodyHistoryEntry[];
    checks: EvidenceAuditCheck[];
    auditedAt: string;
}
