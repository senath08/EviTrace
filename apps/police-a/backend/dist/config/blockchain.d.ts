import { type CardanoDeploymentConfig, type DeployedInstitution } from '@evitrace/blockchain-sdk';
export declare function isBlockchainConfigured(): boolean;
export declare function getBlockfrostProjectId(): string;
export declare function getCardanoProvider(): import("@meshsdk/provider").BlockfrostProvider;
export declare function createCardanoBuilder(): import("@meshsdk/transaction").MeshTxBuilder;
export declare function getCardanoDeployment(): CardanoDeploymentConfig;
export declare function getLocalSdkInstitutionId(): string;
export declare function getLocalDeployedInstitution(): DeployedInstitution;
export declare function getTreasuryAddress(): string;
