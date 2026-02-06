import { Router } from "express";
import * as propertiesCtrl from "../../controllers/properties.controller.js";
import { createPropertyDTO } from "../../mappers/properties.mapper.js";
import { authenticateUser, can } from "../../middlewares/index.js";
import { checkUserQuota } from "../../middlewares/users.middleware.js";
const router = Router();

router.get("/", propertiesCtrl.getAllApprovedProperties);
router.get("/:id", propertiesCtrl.getPropertyById);
router.post("/", [authenticateUser, can("property", "create"), checkUserQuota, createPropertyDTO], propertiesCtrl.crateProperty);

export default router;
