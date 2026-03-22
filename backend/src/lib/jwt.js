import jwt from "jsonwebtoken";

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET não configurado no ambiente");
  }
  return secret;
}

export function signAccessToken({ userId, email, status, role }) {
  const expiresIn = process.env.JWT_EXPIRES_IN ?? "7d";
  return jwt.sign(
    { sub: userId, email, status, role },
    getSecret(),
    { expiresIn },
  );
}

export function verifyAccessToken(token) {
  return jwt.verify(token, getSecret());
}
