import { Router } from 'express';
import { resolvePaymentKeyHash } from '@meshsdk/core';
const router = Router();
router.post('/connect', (req, res) => {
    const { cardanoAddress, cardanoNetworkId, midnightAddress, midnightConnection, } = (req.body ?? {});
    if (typeof cardanoAddress !== 'string' ||
        !cardanoAddress.startsWith('addr_test1') ||
        cardanoNetworkId !== 0) {
        res.status(400).json({ message: 'Valid Cardano Preprod address (addr_test1...) and networkId 0 are required.' });
        return;
    }
    if (midnightAddress !== undefined &&
        (typeof midnightAddress !== 'string' ||
            !midnightAddress.startsWith('mn_addr_preprod1') ||
            midnightConnection?.status !== 'connected' ||
            midnightConnection?.networkId !== 'preprod')) {
        res.status(400).json({ message: 'Invalid Midnight Preprod wallet data.' });
        return;
    }
    let paymentKeyHash;
    try {
        paymentKeyHash = resolvePaymentKeyHash(cardanoAddress).toLowerCase();
    }
    catch {
        res.status(400).json({ message: 'Unable to resolve Cardano payment key hash.' });
        return;
    }
    res.json({
        message: 'Wallet information received',
        institutionId: process.env.INSTITUTION_ID,
        cardanoAddress,
        paymentKeyHash,
        midnightAddress: midnightAddress ?? null,
        ownershipVerified: false,
    });
});
export default router;
//# sourceMappingURL=walletRoutes.js.map