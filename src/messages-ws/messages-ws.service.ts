import { Injectable, Logger } from '@nestjs/common';
import { Socket } from 'socket.io';
// Interfaces
import { ConnectionClients } from './interfaces/connection-clients.interface.js';
// Utils
import { handleErrors } from '../utils/functions.js';
import { LOGGER_SERVICES_TYPES } from '../utils/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { DEFAULT_MESSAGES, DEFAULT_OMIT_USER } from '../utils/consts.js';
import { User } from '../generated/prisma/client.js';

const DEFAULT_MESSAGE_SUCCESS = { message: 'success', status: 200 }

@Injectable()
export class MessagesWsService {

    private _connectedClients: ConnectionClients = {};
    private _logger = new Logger(LOGGER_SERVICES_TYPES.MESSAGES_SERVICE);

    constructor(
        private readonly _prismaService: PrismaService
    ){}

    async registerClient(client: Socket, email: string){

        try {

            const { id } = client;

            const userDb = await this._prismaService.user.findUnique({ 
                where: {
                    email: email,
                }
            }) as User;

            if(!userDb) {
                handleErrors(new Error(DEFAULT_MESSAGES.ERROR_UNEXPECTED), this._logger, LOGGER_SERVICES_TYPES.MESSAGES_SERVICE)
            }

            if(userDb && !userDb.is_active) {
                handleErrors(new Error(DEFAULT_MESSAGES.USER_INACTIVE), this._logger, LOGGER_SERVICES_TYPES.MESSAGES_SERVICE)
            }

            this._checkDuplicatedUser(userDb);

            this._connectedClients[id] = {
                client: client,
                user: userDb
            }

            return Promise.resolve(DEFAULT_MESSAGE_SUCCESS);
            
        } catch (error) {
            handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.MESSAGES_SERVICE)
        }

    }

    async removeClient(client: Socket) {
        try {
            const { id } = client;

            delete this._connectedClients[id];

            return Promise.resolve(DEFAULT_MESSAGE_SUCCESS);
            
        } catch (error) {
            handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.MESSAGES_SERVICE)
        }
    }

    getConnectedClients(): string[] {
        const res = Object.keys(this._connectedClients);
        return res;
    }

    getConnectedClientsObject(): ConnectionClients {
        return this._connectedClients;
    }

    private _checkDuplicatedUser(user: User){

        for (const clientId of Object.keys(this._connectedClients)) {
            const connectedClients = this._connectedClients[clientId];

            if(connectedClients.user.id === user.id){
                connectedClients.client.disconnect();
                break;
            }
            
        }

    }
}
