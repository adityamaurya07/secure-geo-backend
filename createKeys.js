import crypto from "crypto";
import fs from "fs";

const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
});

fs.writeFileSync(
  "public.pem",
  publicKey.export({ type: "pkcs1", format: "pem" }),
);
fs.writeFileSync(
  "private.pem",
  privateKey.export({ type: "pkcs1", format: "pem" }),
);

console.log("Keys generated");
