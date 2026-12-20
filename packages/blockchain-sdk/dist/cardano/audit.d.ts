import type { EvidenceDatum } from "./types.js";
import type { EvidenceState, EvidenceEventType, EvidenceHistoryEntry, CustodyHistoryEntry, CommitmentVerificationResult, EvidenceAuditCheck } from "./audit-types.js";
export declare function classifyEvidenceTransition(previous: EvidenceDatum | null, current: EvidenceDatum): EvidenceEventType;
export declare function buildEvidenceHistory(states: EvidenceState[]): EvidenceHistoryEntry[];
export declare function buildCustodyHistory(history: EvidenceHistoryEntry[]): CustodyHistoryEntry[];
export declare function verifyCommitment(expected: string, observed: string | null): CommitmentVerificationResult;
export declare function validateEvidenceHistory(history: EvidenceHistoryEntry[], currentState: EvidenceState): EvidenceAuditCheck[];
