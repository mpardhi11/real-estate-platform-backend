import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../services/auth.service.js";
import { getToken } from "../services/redis.service.js";

interface User {
  role: {
    permissions: {
      [module: string]: {
        [action: string]: boolean;
      };
    };
  };
}

export type AuthenticatedRequest = Request & { user: any };

export function can(module: string, action: string) {
  return (req: AuthenticatedRequest | Request | any, res: Response, next: NextFunction) => {
    const permissions = req.user.permissions;

    if (permissions?.[module]?.[action] === true) {
      return next();
    }

    return res.status(403).json({
      status: "error",
      message: "Forbidden: You don't have permission to perform this action",
    });
  };
}

export async function authenticateUser(req: Request, res: Response, next: NextFunction) {
  try {
    const bearerToken = req.headers.authorization;
    if (!bearerToken || !bearerToken.startsWith("Bearer ")) return res.status(401).json({ status: "error", message: "Unauthorized" });

    const token = bearerToken.split(" ")[1];
    const decoded = await verifyToken(token);
    const key = `user:${decoded?.id ?? ""}:accessToken`;
    const user = await getToken(key);
    if (!user) return res.status(401).json({ status: "error", message: "Unauthorized" });

    // Attach user info to the request object for downstream use

    req as AuthenticatedRequest;
    (req as AuthenticatedRequest).user = user.user;
    next();
  } catch (error) {
    console.error("Authentication error:", error);
    return res.status(401).json({ status: "error", message: "Unauthorized" });
  }
}
