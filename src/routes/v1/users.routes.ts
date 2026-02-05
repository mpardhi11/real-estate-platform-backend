import { Router } from "express";
const router = Router();

// Example route handlers
router.get("/", (req, res) => {
  res.send("Get all users");
});

export default router;
