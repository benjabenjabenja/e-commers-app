import { OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { MessagesWsService } from './messages-ws.service.js';
import { Server, Socket } from 'socket.io'
// Utils
import { DEFAULT_NAMESPACE_SOCKET, EVENT_EMITTED, EVENT_LISTEN, NO_MESSAGE_RESIVED } from '../utils/consts.js';
import { Logger } from '@nestjs/common';
import { LOGGER_SERVICES_TYPES } from '../utils/enums.js';
import { NewMessageDto } from './dtos/new-message.dtos.js';

@WebSocketGateway({ 
	cors: true,
	namespace: DEFAULT_NAMESPACE_SOCKET
})
export class MessagesWsGateway implements OnGatewayConnection, OnGatewayDisconnect {

	private _logger = new Logger(LOGGER_SERVICES_TYPES.MESSAGES_GATEWAY);

	@WebSocketServer() wss: Server;

  	constructor(
		private readonly _messagesWsService: MessagesWsService
	) {}

	async handleConnection(client: Socket, ...args: any[]) {
		this._logger.log({"Client connected": client.id});

		await this._messagesWsService.registerClient(client);
		
		const connections = this._messagesWsService.getConnectedClients();

		this.wss.emit(EVENT_EMITTED.UPDATED_CLIENTS, connections);
		this._logger.log({ connections: connections });
	}

	async handleDisconnect(client: Socket, reason?: string) {
		this._logger.log('Client disconnected: ', client.id);
		await this._messagesWsService.removeClient(client);
	}

	@SubscribeMessage(EVENT_LISTEN.MESSAGE_CLIENT)
	async onMessageFromClient(client: Socket, payload: NewMessageDto) {

		//! Emite solo al cliente
		//client.emit(EVENT_EMITTED.MESSAGE_SERVER, {
		//	fullName: payload.id,
		//	message: payload.message || NO_MESSAGE_RESIVED
		//})

		//! Emitir a todos MENOS al cliente que lo envia
		//client.broadcast.emit(EVENT_EMITTED.MESSAGE_SERVER, {
		//	fullName: payload.id,
		//	message: payload.message || NO_MESSAGE_RESIVED
		//});

		//! Emite a TODOS
		this.wss.emit(EVENT_EMITTED.MESSAGE_SERVER, {
			fullName: payload.id,
			message: payload.message || NO_MESSAGE_RESIVED
		})


	}
}
