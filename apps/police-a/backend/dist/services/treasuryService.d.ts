import type { UTxO } from '@meshsdk/core';
import { type OutputReference, type TransactionFunding } from '@evitrace/blockchain-sdk';
import type { PoolClient } from 'pg';
export declare function prepareTreasuryFunding(client: PoolClient, options?: {
    requiredSeedUtxo?: boolean;
}): Promise<{
    funding: TransactionFunding;
    seed?: OutputReference;
}>;
export declare function reserveTransactionInputs(client: PoolClient, operationId: string, unsignedTxCbor: string, extraReferences?: Array<{
    ref: OutputReference;
    purpose: string;
}>): Promise<void>;
export declare function fetchCurrentStateUtxo(address: string, assetUnit: string): Promise<UTxO>;
