import forge from "node-forge";

export const sendEncryptedResponse = (req, res, data, status = 200) => {
  try {
    const clientPublicKeyPem = req.headers["x-client-public-key"];
    if (!clientPublicKeyPem) {
      return res.status(400).json({
        message: "Client public key missing",
      });
    }

    const clientPublicKey = forge.pki.publicKeyFromPem(clientPublicKeyPem);

    const encrypted = clientPublicKey.encrypt(JSON.stringify(data), "RSA-OAEP");

    return res.status(status).json({
      encryptedData: forge.util.encode64(encrypted),
    });
  } catch (error) {
    return res.status(500).json({
      message: "Encryption failed",
    });
  }
};
