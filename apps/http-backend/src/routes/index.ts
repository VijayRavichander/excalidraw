import { Router, type Router as IRouter } from "express";
import { authRouter } from "./auth";
import { roomRouter } from "./room";

export const router: IRouter = Router();

router.use("/auth", authRouter);
router.use("/room", roomRouter);
