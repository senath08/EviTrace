import type { MeshTxBuilder } from "@meshsdk/core";
type CoinSelector = NonNullable<ConstructorParameters<typeof MeshTxBuilder>[0]>["selector"];
type RequiredCoinSelector = NonNullable<CoinSelector>;
export declare function createTreasuryAwareCoinSelector(originalSelector: RequiredCoinSelector): RequiredCoinSelector;
export {};
