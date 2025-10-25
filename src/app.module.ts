import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsController } from './cats.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './entities/task';
import { User } from './entities/user';
import { TasksController } from './controllers/task.controller';
import { TaskService } from './services/taskService';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { AuthService } from './services/authService';
import { JwtStrategy } from './services/jwtStrategy';
import { AuthController } from './controllers/auth.controller';
import { UsersService } from './services/userService';
import { LocalStrategy } from './services/localStrategy';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [Task, User],

      synchronize: true,
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      // envFilePath: ['.env'],
    }),
    TypeOrmModule.forFeature([Task, User]),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '300s' },
    }),
  ],
  controllers: [AppController, CatsController, TasksController, AuthController],
  providers: [
    AppService,
    TaskService,
    TypeOrmModule,
    AuthService,
    JwtStrategy,
    LocalStrategy,
    UsersService,
  ],
  exports: [AuthService],
})
export class AppModule {}
