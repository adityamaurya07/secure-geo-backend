import fs from "fs";
import crypto from "crypto";
import path from "path";

const privateKey = fs.readFileSync(
  path.join(process.cwd(), "private.pem"),
  "utf8",
);

const publicKey = fs.readFileSync(
  path.join(process.cwd(), "public.pem"),
  "utf8",
);

export const encryptRSA = (data) => {
  const buffer = Buffer.from(data, "utf8");

  const encrypted = crypto.publicEncrypt(
    {
      key: publicKey,
      padding: crypto.constants.RSA_PKCS1_PADDING,
    },
    buffer,
  );

  return encrypted.toString("base64");
};

export const decryptRSA = (encryptedData) => {
  const buffer = Buffer.from(encryptedData, "base64");

  const decrypted = crypto.privateDecrypt(
    {
      key: privateKey,
      padding: crypto.constants.RSA_PKCS1_PADDING,
    },
    buffer,
  );

  return decrypted.toString("utf8");
};

export const getPublicKey = () => publicKey;
