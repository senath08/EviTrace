import { type EvidenceAssetId, type HexString } from '@evitrace/blockchain-sdk';
/**
 * 1. Prepare Supervisor Registry initialization (Administrator + Treasury signers).
 */
export declare function prepareInitializeRegistry(params: {
    initialSupervisorKeyHash: string;
    lockedLovelace?: bigint;
}): Promise<{
    operationId: string;
    transactionId: string;
    unsignedTx: string;
    requiredSigners: string[];
    registryAssetUnit: string;
    status: string;
}>;
/**
 * 2. Prepare Supervisor rotation (Administrator + Treasury signers).
 */
export declare function prepareUpdateSupervisor(params: {
    newSupervisorKeyHash: string;
}): Promise<{
    operationId: string;
    transactionId: string;
    unsignedTx: string;
    requiredSigners: string[];
    status: string;
}>;
/**
 * 3. Prepare on-chain Evidence Registration (mints Evidence NFT with 32-byte commitments).
 */
export declare function prepareRegisterEvidence(params: {
    evidenceId: string;
    officerKeyHash: string;
    lockedLovelace?: bigint;
}): Promise<{
    operationId: string;
    transactionId: string;
    unsignedTx: string;
    requiredSigners: string[];
    assetId: EvidenceAssetId;
    assetUnit: string;
    status: string;
}>;
/**
 * 4. Prepare on-chain Custody Transfer Initiation (custodian -> pendingRecipient).
 */
export declare function prepareInitiateTransfer(params: {
    evidenceId: string;
    officerKeyHash: string;
    recipientInstitutionId: string;
    eventId?: string;
}): Promise<{
    operationId: string;
    transactionId: string;
    unsignedTx: string;
    requiredSigners: string[];
    status: string;
}>;
/**
 * 5. Prepare on-chain Custody Transfer Acceptance (pendingRecipient -> custodian).
 */
export declare function prepareAcceptTransfer(params: {
    evidenceId: string;
    officerKeyHash: string;
    policyId?: string;
    assetName?: string;
    eventId?: string;
}): Promise<{
    operationId: string;
    transactionId: string;
    unsignedTx: string;
    requiredSigners: string[];
    status: string;
}>;
/**
 * 6. Verify and merge a partial witness set from a CIP-30 wallet (or server signer).
 */
export declare function attachPartialWitness(operationId: string, witnessCbor: HexString): Promise<{
    operationId: string;
    transactionId: string;
    requiredSigners: string[];
    signedBy: string[];
    missingSigners: string[];
    isComplete: boolean;
    status: string;
}>;
/**
 * 7. Broadcast a fully signed transaction to Cardano Preprod.
 */
export declare function submitOperation(operationId: string): Promise<{
    operationId: string;
    transactionId: any;
    status: any;
}>;
/**
 * 8. Check on-chain confirmation & synchronize local PostgreSQL state from the UTxO datum.
 */
export declare function reconcileOperation(operationId: string): Promise<{
    operationId: string;
    transactionId: any;
    confirmed: boolean;
    status: any;
    block?: undefined;
} | {
    operationId: string;
    transactionId: any;
    confirmed: boolean;
    block: string;
    status: string;
}>;
