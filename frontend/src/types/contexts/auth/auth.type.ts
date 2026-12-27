import type { Types } from "mongoose";
import type { Dispatch, SetStateAction } from "react";

export interface AuthContextType {
  user: SanitizedUser;
  isLoggedIn: boolean;
  setIsLoggedIn: Dispatch<SetStateAction<boolean>>;
  isLoading: boolean;
  logout: () => void;
}

export interface SanitizedUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  isVerified: boolean;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}
