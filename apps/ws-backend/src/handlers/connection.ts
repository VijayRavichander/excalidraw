import { authenticateConnection } from "../middleware/auth";
import { WebSocket, RawData } from "ws";
import { handleMessage } from "./message";
import { IncomingMessage } from "http";


export default function handleConnection(ws: WebSocket, request: IncomingMessage){
    const userId = authenticateConnection(request.url);

    if(!userId){
        ws.close();
        return;
    }

    ws.on("message", (data: RawData) => {
        handleMessage(ws, data, userId);
    })
}