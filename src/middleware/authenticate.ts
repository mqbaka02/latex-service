import "dotenv/config";
import type { Request, Response, NextFunction } from "express";

export function authenticate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const secret= process.env.COMPILE_SECRET;
    const authorization= req.headers.authorization;

    if (!secret || authorization!== `Bearer ${secret}`) {

        // console.log(secret);
        // console.log(process.env.PORT);
        // console.log(authorization);

        console.log("========UNAUTHORIZED REQUEST========");

        return res.status(401).json({
            error: "Unauthorized",
        });
    }

    next();
}