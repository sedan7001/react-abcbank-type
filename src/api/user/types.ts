import type { UserStatus, UserGender } from './enums';

export interface User {
  id: string;
  email: string;
  name: string;
  phoneNumber?: string;
  birthDate?: string;
  gender?: UserGender;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface GetUserRequest {
  abcbankUserId: string;
}

export interface GetUserResponse {
  user?: User;
}

export interface UpdateUserRequest {
  abcbankUserId: string;
  name?: string;
  phoneNumber?: string;
}

export interface UpdateUserResponse {
  user?: User;
}
