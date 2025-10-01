import { Module } from '@nestjs/common';
import { KafkaService } from './kafka.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { KAFKA_CLIENT } from './kafka.constants';
import { Partitioners } from 'kafkajs';
import { KafkaController } from './kafka.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: KAFKA_CLIENT,
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'hero',
            brokers: ['kafka:9092'],
            // allowAutoTopicCreation: true,
          },
          //   consumer: {
          //     groupId: 'hero-consumer',
          //     allowAutoTopicCreation: true,
          //     heartbeatInterval: 1000,
          //   },
          //   producer: {
          //     createPartitioner: Partitioners.LegacyPartitioner,
          //   },
        },
      },
    ]),
  ],
  providers: [KafkaService],
  exports: [KafkaService],
  controllers: [KafkaController],
})
export class KafkaModule {}
