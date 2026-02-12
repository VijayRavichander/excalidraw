import jwt, {JwtPayload} from "jsonwebtoken";
import { JWT_SECRET } from "../config";

export function authenticateConnection(url: string | undefined): string | null {

    if(!url) return null;

    // TODO: Change the token to headers instead of query params
    const queryParams = new URLSearchParams(url.split("?")[1]);
    const token = queryParams.get("token") || "";

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        if (decoded && typeof decoded !== "string" && decoded.userId){
            return decoded.userId as string;
        }
    } catch {
        return null;
    }

    return null;
}