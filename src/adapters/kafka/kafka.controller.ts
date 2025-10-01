import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { KAFKA_TOPIC_NAME } from './kafka.constants';

@Controller()
export class KafkaController {
  @MessagePattern(KAFKA_TOPIC_NAME)
  consumePayment(@Payload() message) {
    console.log('message', message);
  }

  @MessagePattern('test.topic')
  consumePayment2(@Payload() message) {
    console.log('message2', message);
  }
}
