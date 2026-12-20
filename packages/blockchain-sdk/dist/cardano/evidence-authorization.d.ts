import type { UTxO } from "@meshsdk/core";
import type { CardanoDeploymentConfig, DeployedInstitution, TransactionFunding, VerificationKeyHash, ParameterizedContract } from "./types.js";
export declare function resolveDeploymentInstitution(deployment: CardanoDeploymentConfig, institutionId: string): DeployedInstitution;
export declare function resolveEvidenceContract(deployment: CardanoDeploymentConfig): ParameterizedContract;
export declare function resolveEvidenceAuthorization(institution: DeployedInstitution, funding: TransactionFunding, registryUtxo: UTxO, actor: VerificationKeyHash): {
    treasury: VerificationKeyHash;
    supervisor: VerificationKeyHash;
    actor: VerificationKeyHash;
    requiredSigners: VerificationKeyHash[];
};
