import { decryptRSA } from "../utils/rsa.js";

const decryptMiddleware = (req, res, next) => {
  try {
    if (req.body?.encryptedData) {
      const decrypted = decryptRSA(req.body.encryptedData);

      req.body = JSON.parse(decrypted);
    }

    next();
  } catch (error) {
    res.status(400).json({ message: "Decryption failed" });
  }
};

export default decryptMiddleware;
