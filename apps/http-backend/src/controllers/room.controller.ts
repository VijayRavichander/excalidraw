import { Request, Response } from "express";

export function createRoom(req: Request, res: Response) {
    res.json({
        message: "Room Reached"
    });
}
