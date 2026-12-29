import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/admin/users/users.module.js';
import { RolesModule } from './modules/admin/roles/roles.module.js';
import { PermissionsModule } from './modules/admin/permissions/permissions.module.js';
import { CategoriaModule } from './modules/admin/inventario/categoria/categoria.module.js';
import { ProductoModule } from './modules/admin/inventario/producto/producto.module.js';
import { AlmacenModule } from './modules/admin/inventario/almacen/almacen.module.js';
import { SucursalModule } from './modules/admin/inventario/sucursal/sucursal.module.js';
import { AuthModule } from './modules/auth/auth.module.js';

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
      entities: [import.meta.dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false

    }),
    UsersModule,
    RolesModule,
    PermissionsModule,
    CategoriaModule,
    ProductoModule,
    SucursalModule,
    AlmacenModule,
    AuthModule,
   
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
