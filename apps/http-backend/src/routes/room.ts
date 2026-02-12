import { Router, type Router as IRouter } from "express";
import { authMiddleware } from "../middleware/auth";
import { createRoom } from "../controllers/room.controller";

export const roomRouter: IRouter = Router();

roomRouter.post("/", authMiddleware, createRoom);
