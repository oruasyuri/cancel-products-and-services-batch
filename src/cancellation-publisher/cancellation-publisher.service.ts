import { Inject, Injectable } from '@nestjs/common';
import { type IMessagingPublisher } from './messaging/messaging-publisher.interface';
import { MESSAGING_TOKENS } from './messaging/messaging.token';

@Injectable()
export class CancellationPublisherService {
  constructor(
    @Inject(MESSAGING_TOKENS.PUBLISHER)
    private readonly publisher: IMessagingPublisher,
  ) {}

  async publish(dto: unknown): Promise<void> {
    await this.publisher.publish(dto);
  }
}
