import { Module } from '@nestjs/common';
import { MessagesWsService } from './messages-ws.service.js';
import { MessagesWsGateway } from './messages-ws.gateway.js';

@Module({
	providers: [
		MessagesWsGateway, 
		MessagesWsService
	],
})
export class MessagesWsModule {}
