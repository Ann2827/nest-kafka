import { Module } from '@nestjs/common';
import { KafkaService } from './kafka.service';
import { ClientsModule } from '@nestjs/microservices';
import { KAFKA_CLIENT } from './kafka.constants';
import { KafkaController } from './kafka.controller';
import { kafkaOptions } from 'src/config/kafka.config';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: KAFKA_CLIENT,
        ...kafkaOptions,
      },
    ]),
  ],
  providers: [KafkaService],
  exports: [KafkaService],
  controllers: [KafkaController],
})
export class KafkaModule {}
