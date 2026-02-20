import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserModule } from './user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      synchronize: true,
      autoLoadModels: true,
      models: [],
    }),

    // ==== new
    JwtModule.registerAsync({
        global: true,
        useFactory: (configService: ConfigService) => ({
          secret: configService.get<string>('JWT'),
          signOptions: { expiresIn: '24hr' },
      }),
      inject: [ConfigService],
    }),
    // ====

    UserModule,
    AuthModule,
  ],

  controllers: [AppController],
  providers: [
    AppService,
  ],
})
export class AppModule {}
