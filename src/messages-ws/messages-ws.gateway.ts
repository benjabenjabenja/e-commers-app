import { OnGatewayConnection, OnGatewayDisconnect, WebSocketGateway } from '@nestjs/websockets';
import { MessagesWsService } from './messages-ws.service.js';
import { Socket } from 'socket.io'
// Utils
import { DEFAULT_NAMESPACE_SOCKET } from '../utils/consts.js';
import { Logger } from '@nestjs/common';
import { LOGGER_SERVICES_TYPES } from '../utils/enums.js';

@WebSocketGateway({ 
	cors: true,
	namespace: DEFAULT_NAMESPACE_SOCKET
})
export class MessagesWsGateway implements OnGatewayConnection, OnGatewayDisconnect {

	private _logger = new Logger(LOGGER_SERVICES_TYPES.MESSAGES_GATEWAY);

  	constructor(
		private readonly _messagesWsService: MessagesWsService
	) {}

	handleConnection(client: Socket, ...args: any[]) {
		this._logger.log('Client connected: ', client.id);
		this._messagesWsService.registerClient(client);
	}

	handleDisconnect(client: Socket, reason?: string) {
		this._logger.log('Client disconnected: ', client.id);
		this._messagesWsService.removeClient(client)
	}
}
