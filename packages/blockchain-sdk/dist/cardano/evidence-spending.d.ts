import type { MeshTxBuilder } from "@meshsdk/core";
import { type EvidenceSpendTxInput, type EvidenceSpendTxResult, type EvidenceSpendAction, type EvidenceDatum, type VerificationKeyHash } from "./types.js";
export declare function resolveEvidenceSpendContext(input: EvidenceSpendTxInput, actor: VerificationKeyHash): {
    evidence: import("./types.js").ParameterizedContract;
    institution: import("./types.js").DeployedInstitution;
    authorization: {
        treasury: VerificationKeyHash;
        supervisor: VerificationKeyHash;
        actor: VerificationKeyHash;
        requiredSigners: VerificationKeyHash[];
    };
    assetUnit: string;
    currentDatum: EvidenceDatum;
    lockedLovelace: bigint;
    custodian: import("./types.js").DeployedInstitution;
};
export type EvidenceSpendContext = ReturnType<typeof resolveEvidenceSpendContext>;
export declare function resolveNewEventCommitment(currentDatum: EvidenceDatum, eventCommitment: string): string;
export declare function completeEvidenceSpend(builder: MeshTxBuilder, input: EvidenceSpendTxInput, context: EvidenceSpendContext, newDatum: EvidenceDatum, action: EvidenceSpendAction): Promise<EvidenceSpendTxResult>;
