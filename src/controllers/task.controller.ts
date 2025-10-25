import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { TaskService } from '../services/taskService';
import { CreateTaskDto } from 'dto/create-task.dto';
import { Task } from '../entities/task';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/helpers/roles.guard';
import { Role } from 'src/enums/role';
import { Roles } from 'src/helpers/roles.decorator';
import { EditTaskDto } from 'dto/edit-task.dto';
import { UserId } from 'src/helpers/user-id.decorator';

@Controller('tasks')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class TasksController {
  constructor(private readonly taskService: TaskService) {}

  @Roles(Role.Editor)
  @Post()
  async create(
    @UserId() userId: number,
    @Body() createTaskDto: CreateTaskDto,
  ): Promise<Task> {
    const { name, completion, category, accessLevel } = createTaskDto;

    const newTask = await this.taskService.add(
      name,
      completion,
      category,
      accessLevel,
      userId,
    );
    return newTask;
  }

  @Roles(Role.Viewer)
  @Get()
  async getAll(): Promise<Task[]> {
    return await this.taskService.findAll();
  }

  @Roles(Role.Editor)
  @Put(':id')
  async edit(
    @Param('id', ParseIntPipe) id: number,
    @Body() editTaskDto: EditTaskDto,
  ): Promise<Task> {
    const { name, completion, category, accessLevel, isActive } = editTaskDto;

    const newTask = await this.taskService.edit(
      id,
      name,
      completion,
      category,
      accessLevel,
      isActive,
    );
    return newTask;
  }

  @Roles(Role.Admin)
  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.taskService.remove(id);
  }
}
