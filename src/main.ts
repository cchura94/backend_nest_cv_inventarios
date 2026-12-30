import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // class-validator
  app.useGlobalPipes(new ValidationPipe());
  
  // swagger
  const config = new DocumentBuilder()
    .setTitle('Backend Api Rest Invenatarios')
    .setDescription('Servicios api rest proyecto inventarios')
    .setVersion('1.0')
    .addTag('apis')
    .addBearerAuth()
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);
  // end swagger

  // habilitando cors
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
