import type { MeshTxBuilder } from "@meshsdk/core";
import { type RegisterEvidenceTxInput, type RegisterEvidenceTxResult, type InitiateEvidenceTransferTxInput, type EvidenceSpendTxResult, type AcceptEvidenceTransferTxInput, type AssignExaminerTxInput, type RecordReportTxInput } from "./types.js";
export declare function buildRegisterEvidenceTx(builder: MeshTxBuilder, input: RegisterEvidenceTxInput): Promise<RegisterEvidenceTxResult>;
export declare function buildInitiateEvidenceTransferTx(builder: MeshTxBuilder, input: InitiateEvidenceTransferTxInput): Promise<EvidenceSpendTxResult>;
export declare function buildAcceptEvidenceTransferTx(builder: MeshTxBuilder, input: AcceptEvidenceTransferTxInput): Promise<EvidenceSpendTxResult>;
export declare function buildAssignExaminerTx(builder: MeshTxBuilder, input: AssignExaminerTxInput): Promise<EvidenceSpendTxResult>;
export declare function buildRecordReportTx(builder: MeshTxBuilder, input: RecordReportTxInput): Promise<EvidenceSpendTxResult>;
