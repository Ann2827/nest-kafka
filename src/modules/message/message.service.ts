import { Injectable } from '@nestjs/common';
import { KafkaService } from 'src/adapters/kafka/kafka.service';

@Injectable()
export class MessageService {
  constructor(private readonly kafkaService: KafkaService) {}

  async test() {
    await this.kafkaService.send();
    return 'test';
  }
}
