import { Injectable, Logger } from '@nestjs/common';
import { Socket } from 'socket.io';
// Interfaces
import { ConnectionClients } from './interfaces/connection-clients.interface.js';
// Utils
import { handleErrors } from '../utils/functions.js';
import { LOGGER_SERVICES_TYPES } from '../utils/enums.js';

const DEFAULT_MESSAGE_SUCCESS = { message: 'success', status: 200 }

@Injectable()
export class MessagesWsService {

    private _connectedClients: ConnectionClients = {};
    private _logger = new Logger(LOGGER_SERVICES_TYPES.MESSAGES_SERVICE);

    async registerClient(client: Socket){

        try {

            const { id } = client;

            this._connectedClients[id] = client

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

    getConnectedClients(): number {
        const res = Object.keys(this._connectedClients).length;
        return res;
    }
}
