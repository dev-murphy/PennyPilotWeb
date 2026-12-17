declare module "#auth-utils" {
  interface User {
    id: string,
    email: string,
    role: string,
  }

  interface UserSession {
    loggedInAt: Date;
  }

  interface SecureSessionData {
    accessToken: string;
    refreshToken: string;
    accessTokenExpiresAt: Date;
    refreshTokenExpiresAt: Date;
  }
}

export { }