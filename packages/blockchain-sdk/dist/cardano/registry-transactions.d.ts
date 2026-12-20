import type { MeshTxBuilder } from "@meshsdk/core";
import type { InitializeSupervisorRegistryTxInput, InitializeSupervisorRegistryTxResult, UpdateSupervisorTxInput, UpdateSupervisorTxResult } from "./types.js";
export declare function buildInitializeSupervisorRegistryTx(builder: MeshTxBuilder, input: InitializeSupervisorRegistryTxInput): Promise<InitializeSupervisorRegistryTxResult>;
export declare function buildUpdateSupervisorTx(builder: MeshTxBuilder, input: UpdateSupervisorTxInput): Promise<UpdateSupervisorTxResult>;
