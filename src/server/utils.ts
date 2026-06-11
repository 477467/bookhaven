// Utility functions for token management
// Note: Password hashing should be done on the server side (Cloudflare Workers)

export function generateToken(userId: number): string {
  // Simple token - in production, use JWT with secret key
  return Buffer.from(`${userId}:${Date.now()}`).toString('base64');
}

export function validateToken(token: string): number | null {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const [userId] = decoded.split(':');
    return parseInt(userId, 10);
  } catch {
    return null;
  }
}

// Mock password hashing for development (use bcrypt on server in production)
export async function hashPassword(password: string): Promise<string> {
  // In production: return await bcrypt.hash(password, 10)
  return Buffer.from(password).toString('base64');
}

export async function comparePasswords(password: string, hash: string): Promise<boolean> {
  // In production: return await bcrypt.compare(password, hash)
  return Buffer.from(password).toString('base64') === hash;
}
