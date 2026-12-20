import { type CardanoNetworkId, type SupervisorRegistryParameters, type SupervisorRegistryContract, type EvidenceValidatorParameters, type ParameterizedContract } from "./types.js";
export declare function parameterizeSupervisorRegistry(parameters: SupervisorRegistryParameters, networkId?: CardanoNetworkId): SupervisorRegistryContract;
export declare function parameterizeEvidenceContract(parameters: EvidenceValidatorParameters, networkId?: CardanoNetworkId): ParameterizedContract;
