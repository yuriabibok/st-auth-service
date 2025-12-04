import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { UserCreatedEvent } from './user-created.event';

@Injectable()
export class UserCreatedHandler {
  private readonly logger = new Logger(UserCreatedHandler.name);

  @OnEvent('user.created')
  async handleUserCreated(event: UserCreatedEvent) {
    this.logger.log(`User created: ${event.userId} (${event.email})`);
    
    // TODO: Send event to PubSub (Google Cloud Pub/Sub or other broker)
    // Example for Google Cloud Pub/Sub:
    // await this.pubSubService.publish('user-created', {
    //   userId: event.userId,
    //   email: event.email,
    //   provider: event.provider,
    //   createdAt: event.createdAt,
    // });

    // Temporary implementation - just log the event
    console.log('UserCreated event:', JSON.stringify(event, null, 2));
  }
}
