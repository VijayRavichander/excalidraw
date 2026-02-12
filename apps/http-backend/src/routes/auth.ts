import { Router, type Router as IRouter } from "express";
import { signin, signup } from "../controllers/auth.controller";

export const authRouter: IRouter = Router();

authRouter.post("/signin", signin);
authRouter.post("/signup", signup);
