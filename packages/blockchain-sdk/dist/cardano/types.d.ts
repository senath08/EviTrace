import type { UTxO } from "@meshsdk/core";
export type HexString = string;
export type VerificationKeyHash = HexString;
export type PolicyId = HexString;
export type AssetName = HexString;
export type Commitment = HexString;
export interface OutputReference {
    transactionId: HexString;
    outputIndex: number;
}
export declare enum InstitutionKind {
    Police = 0,
    GovernmentAnalyst = 1
}
export interface Institution {
    kind: InstitutionKind;
    treasury: VerificationKeyHash;
    registryPolicyId: PolicyId;
    registryAssetName: AssetName;
}
export interface SupervisorRegistryParameters {
    administrator: VerificationKeyHash;
    treasury: VerificationKeyHash;
    seed: OutputReference;
}
export interface SupervisorRegistryDatum {
    supervisor: VerificationKeyHash;
    version: bigint;
}
export type RegistryMintAction = {
    type: "InitializeRegistry";
};
export type RegistrySpendAction = {
    type: "UpdateSupervisor";
    newSupervisor: VerificationKeyHash;
};
export interface EvidenceValidatorParameters {
    institutions: Institution[];
}
export interface EvidenceAssetId {
    policyId: PolicyId;
    assetName: AssetName;
}
export interface EvidenceDatum {
    assetName: AssetName;
    caseLinkCommitment: Commitment;
    evidenceCommitment: Commitment;
    custodian: VerificationKeyHash;
    assignedExaminer: VerificationKeyHash | null;
    pendingRecipient: VerificationKeyHash | null;
    reportCommitment: Commitment | null;
    eventCommitment: Commitment;
    version: bigint;
}
export type EvidenceMintAction = {
    type: "RegisterEvidence";
    seed: OutputReference;
    officer: VerificationKeyHash;
};
export type EvidenceSpendAction = {
    type: "InitiateTransfer";
    officer: VerificationKeyHash;
    recipient: VerificationKeyHash;
    eventCommitment: Commitment;
} | {
    type: "AcceptTransfer";
    officer: VerificationKeyHash;
    eventCommitment: Commitment;
} | {
    type: "AssignExaminer";
    officer: VerificationKeyHash;
    examiner: VerificationKeyHash;
    eventCommitment: Commitment;
} | {
    type: "RecordReport";
    examiner: VerificationKeyHash;
    reportCommitment: Commitment;
    eventCommitment: Commitment;
};
export type CardanoNetworkId = 0 | 1;
export interface ParameterizedContract {
    script: {
        code: HexString;
        version: "V3";
    };
    policyId: PolicyId;
    address: string;
    networkId: CardanoNetworkId;
}
export interface SupervisorRegistryContract extends ParameterizedContract {
    registryAssetName: AssetName;
    registryAssetUnit: string;
}
export type CardanoNetwork = "preprod" | "preview" | "mainnet";
export interface InstitutionDeploymentInput extends SupervisorRegistryParameters {
    id: string;
    kind: InstitutionKind;
}
export interface CardanoDeploymentInput {
    network: CardanoNetwork;
    institutions: InstitutionDeploymentInput[];
}
export interface DeployedInstitution {
    id: string;
    administrator: VerificationKeyHash;
    seed: OutputReference;
    institution: Institution;
    registry: SupervisorRegistryContract;
}
export interface CardanoDeploymentConfig {
    network: CardanoNetwork;
    networkId: CardanoNetworkId;
    institutions: DeployedInstitution[];
    evidence: ParameterizedContract;
}
export interface TransactionFunding {
    treasury: VerificationKeyHash;
    changeAddress: string;
    fundingUtxos: UTxO[];
    collateral: UTxO;
}
export interface InitializeSupervisorRegistryTxInput {
    institution: DeployedInstitution;
    funding: TransactionFunding;
    initialSupervisor: VerificationKeyHash;
    lockedLovelace: bigint;
}
export interface InitializeSupervisorRegistryTxResult {
    unsignedTx: HexString;
    registryPolicyId: PolicyId;
    registryAssetName: AssetName;
    registryAssetUnit: string;
    registryAddress: string;
    requiredSigners: VerificationKeyHash[];
}
export interface UpdateSupervisorTxInput {
    institution: DeployedInstitution;
    funding: TransactionFunding;
    registryUtxo: UTxO;
    newSupervisor: VerificationKeyHash;
    lockedLovelace?: bigint;
}
export interface UpdateSupervisorTxResult {
    unsignedTx: HexString;
    registryAssetUnit: string;
    registryAddress: string;
    previousSupervisor: VerificationKeyHash;
    newSupervisor: VerificationKeyHash;
    previousVersion: bigint;
    newVersion: bigint;
    requiredSigners: VerificationKeyHash[];
}
export interface RegisterEvidenceTxInput {
    deployment: CardanoDeploymentConfig;
    institutionId: string;
    funding: TransactionFunding;
    registryUtxo: UTxO;
    seed: OutputReference;
    officer: VerificationKeyHash;
    caseLinkCommitment: Commitment;
    evidenceCommitment: Commitment;
    eventCommitment: Commitment;
    lockedLovelace: bigint;
}
export interface RegisterEvidenceTxResult {
    unsignedTx: HexString;
    assetId: EvidenceAssetId;
    assetUnit: string;
    evidenceAddress: string;
    datum: EvidenceDatum;
    requiredSigners: VerificationKeyHash[];
}
export interface EvidenceSpendTxInput {
    deployment: CardanoDeploymentConfig;
    institutionId: string;
    funding: TransactionFunding;
    registryUtxo: UTxO;
    evidenceUtxo: UTxO;
    assetId: EvidenceAssetId;
    lockedLovelace?: bigint;
}
export interface EvidenceSpendTxResult {
    unsignedTx: HexString;
    assetId: EvidenceAssetId;
    assetUnit: string;
    evidenceAddress: string;
    previousDatum: EvidenceDatum;
    datum: EvidenceDatum;
    requiredSigners: VerificationKeyHash[];
}
export interface InitiateEvidenceTransferTxInput extends EvidenceSpendTxInput {
    officer: VerificationKeyHash;
    recipientInstitutionId: string;
    eventCommitment: Commitment;
}
export interface AcceptEvidenceTransferTxInput extends EvidenceSpendTxInput {
    officer: VerificationKeyHash;
    eventCommitment: Commitment;
}
export interface AssignExaminerTxInput extends EvidenceSpendTxInput {
    officer: VerificationKeyHash;
    examiner: VerificationKeyHash;
    eventCommitment: Commitment;
}
export interface RecordReportTxInput extends EvidenceSpendTxInput {
    examiner: VerificationKeyHash;
    reportCommitment: Commitment;
    eventCommitment: Commitment;
}
export interface TransactionSignatureStatus {
    transactionId: HexString;
    requiredSigners: VerificationKeyHash[];
    signedBy: VerificationKeyHash[];
    missingSigners: VerificationKeyHash[];
    isComplete: boolean;
}
export interface MergeTransactionWitnessesResult extends TransactionSignatureStatus {
    transactionCbor: HexString;
}
export interface CardanoTransactionSubmitter {
    submitTx(transactionCbor: string): Promise<string>;
}
