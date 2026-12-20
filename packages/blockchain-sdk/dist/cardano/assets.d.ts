import { type AssetName, type PolicyId, type EvidenceAssetId, type OutputReference } from "./types.js";
export declare function deriveAssetName(seed: OutputReference): AssetName;
export declare function createEvidenceAssetId(policyId: PolicyId, seed: OutputReference): EvidenceAssetId;
export declare function toAssetUnit(assetId: EvidenceAssetId): string;
export declare function fromAssetUnit(unit: string): EvidenceAssetId;
