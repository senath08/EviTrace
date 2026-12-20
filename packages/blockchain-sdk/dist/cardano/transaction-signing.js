import { Transaction, TransactionWitnessSet, CborSet, VkeyWitness, Crypto, } from "@meshsdk/core-cst";
// CBOR validation
function assertCborHex(value, fieldName) {
    if (typeof value !== "string" ||
        value.length === 0 ||
        value.length % 2 !== 0 ||
        !/^[0-9a-fA-F]+$/.test(value)) {
        throw new Error(`${fieldName} must be valid hexadecimal CBOR`);
    }
}
function deserializeTransaction(transactionCbor) {
    assertCborHex(transactionCbor, "Transaction");
    return Transaction.fromCbor(transactionCbor);
}
function deserializeWitnessSet(witnessCbor) {
    assertCborHex(witnessCbor, "Witness set");
    return TransactionWitnessSet.fromCbor(witnessCbor);
}
// Transaction body hash
export function getTransactionBodyHash(transactionCbor) {
    const transaction = deserializeTransaction(transactionCbor);
    return transaction.body().hash().toLowerCase();
}
// Required signer identities
function getRequiredSigners(transaction) {
    const requiredSigners = transaction.body().requiredSigners();
    const signers = requiredSigners
        ?.values()
        .map(signer => signer.toCore().toLowerCase()) ?? [];
    return [...new Set(signers)];
}
// Cryptographic witness verification
function verifyWitness(witness, transactionId) {
    const publicKey = Crypto.Ed25519PublicKey.fromHex(witness.vkey());
    const signature = Crypto.Ed25519Signature.fromHex(witness.signature());
    const isValid = publicKey.verify(signature, transactionId);
    if (!isValid) {
        throw new Error("Invalid transaction signature");
    }
    return publicKey.hash().hex().toLowerCase();
}
// Collect and deduplicate valid witnesses
function collectWitnesses(transactionId, witnessSets) {
    const witnesses = new Map();
    for (const witnessSet of witnessSets) {
        const vkeys = witnessSet.vkeys()?.values() ?? [];
        for (const witness of vkeys) {
            const signer = verifyWitness(witness, transactionId);
            // Every received witness must be valid,
            // including duplicate witnesses.
            if (!witnesses.has(signer)) {
                witnesses.set(signer, witness);
            }
        }
    }
    return witnesses;
}
// Build signature status
function createSignatureStatus(transaction, witnesses) {
    const transactionId = transaction.body().hash().toLowerCase();
    const requiredSigners = getRequiredSigners(transaction);
    if (requiredSigners.length === 0) {
        throw new Error("Transaction has no explicit required signers");
    }
    const signedBy = [...witnesses.keys()];
    const missingSigners = requiredSigners.filter(signer => !witnesses.has(signer));
    return {
        transactionId,
        requiredSigners,
        signedBy,
        missingSigners,
        isComplete: missingSigners.length === 0,
    };
}
// Verify the transaction's existing signatures
export async function verifyRequiredSignatures(transactionCbor) {
    await Crypto.ready();
    const transaction = deserializeTransaction(transactionCbor);
    const transactionId = transaction.body().hash().toLowerCase();
    const witnesses = collectWitnesses(transactionId, [transaction.witnessSet()]);
    return createSignatureStatus(transaction, witnesses);
}
// Merge externally supplied partial witness sets
export async function mergeTransactionWitnesses(transactionCbor, partialWitnessSets) {
    await Crypto.ready();
    const transaction = deserializeTransaction(transactionCbor);
    const originalBody = transaction.body().toCbor();
    const transactionId = transaction.body().hash().toLowerCase();
    const originalWitnessSet = transaction.witnessSet();
    const externalWitnessSets = partialWitnessSets.map(deserializeWitnessSet);
    // Verify all signatures against the original body.
    const witnesses = collectWitnesses(transactionId, [
        originalWitnessSet,
        ...externalWitnessSets,
    ]);
    // Update only the verification key witnesses.
    // Preserve the original scripts, datums and redeemers.
    if (witnesses.size > 0) {
        originalWitnessSet.setVkeys(CborSet.fromCore([...witnesses.values()].map(witness => witness.toCore()), VkeyWitness.fromCore));
        transaction.setWitnessSet(originalWitnessSet);
    }
    const mergedCbor = transaction.toCbor().toLowerCase();
    const mergedTransaction = deserializeTransaction(mergedCbor);
    // Verify that merging did not alter the body.
    if (mergedTransaction.body().toCbor() !==
        originalBody ||
        mergedTransaction.body().hash().toLowerCase() !==
            transactionId) {
        throw new Error("Transaction body changed during witness merging");
    }
    const status = await verifyRequiredSignatures(mergedCbor);
    return {
        transactionCbor: mergedCbor,
        ...status,
    };
}
// Submit a fully signed transaction
export async function submitSignedTransaction(provider, transactionCbor, expectedTransactionId) {
    const status = await verifyRequiredSignatures(transactionCbor);
    if (status.transactionId !==
        expectedTransactionId.toLowerCase()) {
        throw new Error("Transaction ID does not match expected transaction");
    }
    if (!status.isComplete) {
        throw new Error(`Missing required signatures: ${status.missingSigners.join(", ")}`);
    }
    const submittedTransactionId = await provider.submitTx(transactionCbor);
    if (submittedTransactionId.toLowerCase() !==
        status.transactionId) {
        throw new Error("Provider returned an unexpected transaction ID");
    }
    return submittedTransactionId.toLowerCase();
}
//# sourceMappingURL=transaction-signing.js.map