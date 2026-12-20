export declare function generateId(prefix: string): string;
export declare function hashFile(filePath: string): Promise<string>;
export declare function hashEventPayload(payload: Record<string, unknown>): string;
export declare function signEventHash(eventHash: string): string;
