export interface AuthRequest {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  refreshTokenExpiresAt: string;
  user: {
    id: string;
    email: string;
    role: string;
  }
}