import { Request, Response, Router } from "express";
import { authenticateUser, can } from "../../middlewares/index.js";
const router = Router();

// Example route handlers
router.get("/", [authenticateUser, can("property", "create")], (req: Request, res: Response) => {
  res.send("Get all users");
});

export default router;
