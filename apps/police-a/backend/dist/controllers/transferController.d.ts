import type { Request, Response } from 'express';
export declare function initiateTransfer(req: Request, res: Response): Promise<void>;
export declare function receiveTransfer(req: Request, res: Response): Promise<void>;
