import type { HexString, TransactionSignatureStatus, MergeTransactionWitnessesResult, CardanoTransactionSubmitter } from "./types.js";
export declare function getTransactionBodyHash(transactionCbor: HexString): HexString;
export declare function verifyRequiredSignatures(transactionCbor: HexString): Promise<TransactionSignatureStatus>;
export declare function mergeTransactionWitnesses(transactionCbor: HexString, partialWitnessSets: HexString[]): Promise<MergeTransactionWitnessesResult>;
export declare function submitSignedTransaction(provider: CardanoTransactionSubmitter, transactionCbor: HexString, expectedTransactionId: HexString): Promise<HexString>;
