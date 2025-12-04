import { UserRole } from '@prisma/client';

export interface JwtPayload {
  sub: string; // user id
  email: string;
  role: UserRole;
  teams?: string[]; // array of user team IDs
  iat?: number;
  exp?: number;
}
