import { Request, Response, Router } from "express";
const router = Router();

// Example route handlers
router.get("/", (req: Request, res: Response) => {
  res.send("Get all users");
});

export default router;
