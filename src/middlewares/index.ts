import { NextFunction, Request, Response } from "express";

interface User {
  role: {
    permissions: {
      [module: string]: {
        [action: string]: boolean;
      };
    };
  };
}

export interface AuthenticatedRequest extends Request {
  user: User;
}

export function can(module: string, action: string) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const permissions = req.user.role.permissions;

    if (permissions?.[module]?.[action] === true) {
      return next();
    }

    return res.status(403).json({ message: "Forbidden" });
  };
}
