import { Request } from "express";
export interface SignUpDTO {
  user: {
    name: string;
    email: string;
    roleId: number;
    accountStatus: string;
    createdAt: Date;
    updatedAt: Date;
    passwordHash?: string;
  };
  password: string;
  userProfile: {
    firstName: string;
    lastName: string;
    registrationDate: Date;
    lastLoginAt: Date;
  };
  notificationSetting: {
    isEmailNotificationsEnabled: boolean;
    isSmsNotificationsEnabled: boolean;
    isWhatsappNotificationsEnabled: boolean;
    isInAppNotificationsEnabled: boolean;
    createdAt: Date;
    updatedAt: Date;
  };
  userSubscription: {
    planId: number;
    startAt: Date;
    endsAt: Date;
    createdAt: Date;
    updatedAt: Date;
    status: string;
  };
}

export interface User {
  role: {
    permissions: {
      [module: string]: {
        [action: string]: boolean;
      };
    };
  };
}

export type AuthenticatedRequest = Request & { user: any };
