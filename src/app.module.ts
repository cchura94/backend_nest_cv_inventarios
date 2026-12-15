import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.BD_HOST,
      port: Number(process.env.BD_PORT) || 5432,
      username: process.env.BD_USERNAME,
      password: process.env.BD_PASSWORD ,
      database: process.env.BD_DATABASE,
      entities: [import.meta.dirname + '/../**/*.entity{.ts,.js}'],
      synchronize: false

    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
