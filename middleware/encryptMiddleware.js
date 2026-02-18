import { encryptRSA } from "../utils/rsa.js";

const encryptMiddleware = (req, res, next) => {
  const originalJson = res.json;

  res.json = function (data) {
    const encrypted = encryptRSA(JSON.stringify(data));

    return originalJson.call(this, {
      encryptedData: encrypted,
    });
  };

  next();
};

export default encryptMiddleware;
