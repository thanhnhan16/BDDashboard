import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: "http://localhost:3000",
  });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true ,transform: true,}));
  app.setGlobalPrefix('api', { exclude: [''] });
  await app.listen(process.env.PORT ?? 8080);
}
bootstrap();
