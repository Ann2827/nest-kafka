import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { KafkaStatus } from '@nestjs/microservices';
import { kafkaOptions } from './config/kafka.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const server = app.connectMicroservice(kafkaOptions);
  server.status.subscribe((status: KafkaStatus) => {
    console.log('st!!!!', status);
  });

  await app.startAllMicroservices();
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap().catch((error) => {
  console.error(error);
});
