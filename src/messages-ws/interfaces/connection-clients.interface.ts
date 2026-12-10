import { Socket } from "socket.io";
import { User } from "../../generated/prisma/client.js";

export interface ConnectionClients {
    [id: string]: {
        client: Socket,
        user: User
    }
}