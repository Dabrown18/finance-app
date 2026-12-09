export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

/** What the API returns from login and refresh. */
export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  user: User;
}
