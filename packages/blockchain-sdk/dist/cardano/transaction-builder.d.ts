import { MeshTxBuilder } from "@meshsdk/core";
export interface TransactionBuilderOptions {
    evaluator?: "blockfrost" | "scalus";
}
export declare function createTransactionBuilder(projectId: string, options?: TransactionBuilderOptions): MeshTxBuilder;
