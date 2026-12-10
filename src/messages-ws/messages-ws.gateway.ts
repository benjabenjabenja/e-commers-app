import { 
	OnGatewayConnection,
	 OnGatewayDisconnect, 
	 SubscribeMessage, 
	 WebSocketGateway, 
	 WebSocketServer 
	} from '@nestjs/websockets';
import { JwtService } from '@nestjs/jwt';
import { Inject, Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io'
import { MessagesWsService } from './messages-ws.service.js';
// DTOs
import { NewMessageDto } from './dtos/new-message.dtos.js';
// Utils
import { 
	DEFAULT_NAMESPACE_SOCKET, 
	EVENT_EMITTED, 
	EVENT_LISTEN, 
	NO_MESSAGE_RESIVED 
} from '../utils/consts.js';
import { LOGGER_SERVICES_TYPES } from '../utils/enums.js';
import { handleErrors } from '../utils/functions.js';
import { ConnectionClients } from './interfaces/connection-clients.interface.js';

@WebSocketGateway({ 
	cors: true,
	namespace: DEFAULT_NAMESPACE_SOCKET
})
export class MessagesWsGateway implements OnGatewayConnection, OnGatewayDisconnect {

	private _logger = new Logger(LOGGER_SERVICES_TYPES.MESSAGES_GATEWAY);

	@WebSocketServer() wss: Server;

  	constructor(
		private readonly _messagesWsService: MessagesWsService,
		@Inject()
		private readonly _jwtService: JwtService
	) {}

	async handleConnection(client: Socket, ...args: any[]) {

		const token = client.handshake.headers.authentication as string;

		try {

			const res = await this._jwtService.verifyAsync(token);

			console.log({ validToken: res })

			await this._messagesWsService.registerClient(client, res.email);

			console.log({ auth: res })
			
		} catch (error) {
			client.disconnect();
			handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.MESSAGES_GATEWAY);
		}

		this._logger.log({"Client connected": client.id, token});
		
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

		const fullName = this.getUsernameBySocketId(payload.id).user.full_name;

		console.log({fullName})

		//! Emite a TODOS
		this.wss.emit(EVENT_EMITTED.MESSAGE_SERVER, {
			fullName: fullName,
			message: payload.message || NO_MESSAGE_RESIVED
		})


	}

	getUsernameBySocketId(client: string){
		const clients: ConnectionClients =  this._messagesWsService.getConnectedClientsObject()
		return clients[client];
	}
}
