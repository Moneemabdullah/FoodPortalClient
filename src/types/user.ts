export enum Role {
  CUSTOMER = "CUSTOMER",
  PROVIDER = "PROVIDER",
  ADMIN = "ADMIN",
}

export interface User {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  role: Role;
  image?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Session {
  expiresAt: number;
  token: string;
  createdAt: number;
  updatedAt: number;
  ipAddress?: string;
  userAgent?: string;
  userId: string;
}

export interface SessionResponse {
  session: Session | null;
  user: User | null;
}
