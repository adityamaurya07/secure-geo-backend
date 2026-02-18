import { getPublicKey } from "../utils/rsa.js";

export const getKeys = (req, res) => {
  const publickKey = getPublicKey();

  res.json({ publickKey });
};
