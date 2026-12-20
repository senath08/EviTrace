import type { Request, Response } from 'express';
export declare function registerEvidence(req: Request, res: Response): Promise<void>;
export declare function listEvidence(_req: Request, res: Response): Promise<void>;
export declare function getEvidenceById(req: Request, res: Response): Promise<void>;
