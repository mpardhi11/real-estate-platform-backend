import { Router } from "express";
import { ACTION_KEY, MODULE_KEY } from "../../constant/roles.js";
import * as adminCtrl from "../../controllers/admin.controller.js";
import { authenticateUser, can } from "../../middlewares/index.js";
const router = Router();

// Example route handlers
router.get("/users", [authenticateUser, can(MODULE_KEY.USER, ACTION_KEY.USER.GET)], adminCtrl.getAllUsers);

export default router;
