// EviTrace cardano NFT asset identity utilties
import { resolveDataHash, } from "@meshsdk/core";
import { assertAssetName, assertPolicyId, } from "./validation.js";
import { serializeOutputReference, } from "./serialization.js";
// Determine NFT asset name generation
// Matches the Aiken implementation
// crypto.blake2b_256(cbor.serialise(seed))
export function deriveAssetName(seed) {
    const data = serializeOutputReference(seed);
    const assetName = resolveDataHash(data, "Mesh").toLowerCase();
    assertAssetName(assetName);
    return assetName;
}
// Evidence NFT identity
// COnstruct a complete evidence NFT identity
export function createEvidenceAssetId(policyId, seed) {
    assertPolicyId(policyId);
    return {
        policyId: policyId.toLowerCase(),
        assetName: deriveAssetName(seed),
    };
}
// Convert an asset identity into a cardano asset units
// Asset unit = Policy ID + Asset Name
export function toAssetUnit(assetId) {
    assertPolicyId(assetId.policyId);
    assertAssetName(assetId.assetName);
    return (assetId.policyId.toLowerCase() +
        assetId.assetName.toLowerCase());
}
// COnvert a cardano asset unit into an EviTrace asset identity
export function fromAssetUnit(unit) {
    if (typeof unit != "string" ||
        unit.length !== 120) {
        throw new Error("EviTrace asset unit must contain 120 hexadecimal characters");
    }
    const policyId = unit.slice(0, 56);
    const assetName = unit.slice(56);
    assertPolicyId(policyId);
    assertAssetName(assetName);
    return {
        policyId: policyId.toLocaleLowerCase(),
        assetName: assetName.toLowerCase(),
    };
}
//# sourceMappingURL=assets.js.map