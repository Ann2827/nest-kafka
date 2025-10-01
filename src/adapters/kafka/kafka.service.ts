import {
  Inject,
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { KAFKA_CLIENT, KAFKA_TOPIC_NAME } from './kafka.constants';
import { ClientKafka, KafkaStatus } from '@nestjs/microservices';

@Injectable()
export class KafkaService implements OnModuleInit, OnModuleDestroy {
  constructor(
    @Inject(KAFKA_CLIENT) private readonly kafkaClient: ClientKafka,
  ) {}

  async onModuleInit() {
    this.kafkaClient.status.subscribe((status: KafkaStatus) => {
      console.log('Kafka status: ', status);
    });
    this.kafkaClient.subscribeToResponseOf(KAFKA_TOPIC_NAME);

    await this.kafkaClient.connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.kafkaClient.close();
  }

  async send() {
    return this.kafkaClient.producer.send({
      topic: KAFKA_TOPIC_NAME,
      messages: [
        {
          key: '1',
          value: JSON.stringify({ test: 'test1' }),
        },
      ],
    });
  }
}
