import { Response, Router } from "express";
import { AuthenticatedRequest, authenticateUser, can } from "../../middlewares/index.js";
const router = Router();

// Example route handlers
router.get("/", authenticateUser, can("users", "read"), ((req: AuthenticatedRequest, res: Response) => {
  res.send("Get all users");
}) as any);

export default router;
