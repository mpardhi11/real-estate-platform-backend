import { Router } from "express";
import * as userCtrl from "../../controllers/user.controller.js";
import { signUpDTO } from "../../mappers/users.js";
import { validateSignUp } from "../../middlewares/users.middleware.js";
import adminRoutes from "./admin.routes.js";
import propertyRoutes from "./properties.routes.js";
import userRoutes from "./users.routes.js";
const v1Router = Router();

v1Router.use("/users", userRoutes);
v1Router.post("/sign-up", [validateSignUp, signUpDTO], userCtrl.signUp);
v1Router.post("/login", userCtrl.login);
v1Router.use("/properties", propertyRoutes);
v1Router.use("/admin", adminRoutes);

export default v1Router;
