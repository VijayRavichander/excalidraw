import { WebSocketServer } from "ws";
import handleConnection from "./handlers/connection";

const wss = new WebSocketServer({port: 8080});

wss.on('connection', handleConnection);

console.log("WS Backend on 8080");


