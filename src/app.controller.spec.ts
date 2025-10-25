import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TaskService } from './services/taskService';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './entities/task';
import { TasksController } from './controllers/task.controller';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController, TasksController],
      providers: [AppService, TaskService],
      exports: [TaskService, TypeOrmModule],
      imports: [TypeOrmModule.forFeature([Task])],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });
});
