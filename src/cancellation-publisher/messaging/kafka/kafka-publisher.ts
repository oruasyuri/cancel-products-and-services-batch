import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Kafka, Producer } from 'kafkajs';
import { IMessagingPublisher } from '../messaging-publisher.interface';

@Injectable()
export class KafkaPublisher
  implements IMessagingPublisher, OnModuleInit, OnModuleDestroy
{
  private readonly client: Kafka;
  private readonly producer: Producer;

  constructor() {
    this.client = new Kafka({
      clientId: 'cancel-products-and-services-batch',
      brokers: ['localhost:9092'],
    });

    this.producer = this.client.producer();
  }

  async onModuleInit(): Promise<void> {
    await this.producer.connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.producer.disconnect();
  }

  async publish(payload: unknown): Promise<void> {
    const buffer = Buffer.from(JSON.stringify(payload));

    await this.producer.send({
      topic: 'TOPIC',
      messages: [{ value: buffer }],
    });
  }
}
