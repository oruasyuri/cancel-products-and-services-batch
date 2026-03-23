import { Module } from '@nestjs/common';
import { CancellationPublisherService } from './cancellation-publisher.service';
import { KafkaPublisher } from './messaging/kafka/kafka-publisher';
import { MESSAGING_TOKENS } from './messaging/messaging.token';

@Module({
  providers: [
    CancellationPublisherService,
    { provide: MESSAGING_TOKENS.PUBLISHER, useClass: KafkaPublisher },
  ],
})
export class CancellationPublisherModule {}
