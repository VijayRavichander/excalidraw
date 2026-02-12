import { Request, Response } from "express";
import { SignInSchema, CreateUserSchema } from "@repo/common/types";

export function signin(req: Request, res: Response) {
    const data = SignInSchema.safeParse(req.body);

    if (!data.success) {
        res.status(400).json({
            message: "Bad Request"
        });
        return;
    }

    res.json({
        message: "Logged In"
    });
}

export function signup(req: Request, res: Response) {
    const data = CreateUserSchema.safeParse(req.body);

    if (!data.success) {
        res.status(400).json({
            message: "Bad Request"
        });
        return;
    }

    res.json({
        message: "Signed UP"
    });
}
