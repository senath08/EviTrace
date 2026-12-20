import { BlockfrostProvider } from "@meshsdk/core";
export function createCardanoProvider(projectId) {
    if (!projectId.trim()) {
        throw new Error("Blockfrost project ID is required.");
    }
    if (!projectId.startsWith("preprod")) {
        throw new Error("A Cardano Preprod project ID is required.");
    }
    return new BlockfrostProvider(projectId);
}
//# sourceMappingURL=provider.js.map