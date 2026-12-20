import { type MeshTxBuilder, type UTxO } from "@meshsdk/core";
import type { TransactionFunding, VerificationKeyHash, OutputReference } from "./types.js";
export declare function getUtxoReference(utxo: UTxO): OutputReference;
export declare function isSameOutputReference(first: OutputReference, second: OutputReference): boolean;
export declare function assertTreasuryAddress(address: string, treasury: VerificationKeyHash): void;
export declare function assertTransactionFunding(funding: TransactionFunding): void;
export declare function configureTransactionFunding(builder: MeshTxBuilder, funding: TransactionFunding): MeshTxBuilder;
export declare function addRequiredSigners(builder: MeshTxBuilder, signers: VerificationKeyHash[]): MeshTxBuilder;
export declare function assertStateUtxo(utxo: UTxO, expectedAddress: string, expectedAssetUnit: string): {
    lockedLovelace: bigint;
    inlineDatum: string;
};
