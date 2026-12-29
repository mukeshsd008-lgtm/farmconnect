import crypto from "crypto";

export function hashPassword(password) {
  return crypto.createHash("sha256").update(`farmconnect.demo.v1:${password}`).digest("hex");
}

export function newToken() {
  return crypto.randomBytes(24).toString("hex");
}

export function uid(prefix) {
  return `${prefix}_${crypto.randomBytes(6).toString("hex")}`;
}
