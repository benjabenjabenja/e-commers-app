import { Socket } from "socket.io";

export interface ConnectionClients {
    [id: string]: Socket
}