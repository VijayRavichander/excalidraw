import { WebSocket, RawData } from "ws";
export function handleMessage(ws: WebSocket, data: RawData, userId: string){
    ws.send("pong");
}