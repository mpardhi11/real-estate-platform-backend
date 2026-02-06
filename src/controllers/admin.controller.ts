import { Request, Response } from "express";
import { HttpError } from "../errors/index.js";
import * as adminService from "../services/admin.service.js";
import { AuthenticatedRequest } from "../types/user.types.js";

export async function getAllUsers(req: Request, res: Response): Promise<Response> {
  const user = (req as AuthenticatedRequest).user;
  try {
    console.log(`Admin ${user.id} is fetching all users`);

    const users = await adminService.fetchAllUsers();

    return res.status(200).json({ status: "success", message: "Users fetched successfully", data: users });
  } catch (error) {
    console.log("Error fetching users:", error);
    return res.status((error as HttpError)?.statusCode || 500).json({ status: "error", message: "Internal Server Error" });
  }
}
