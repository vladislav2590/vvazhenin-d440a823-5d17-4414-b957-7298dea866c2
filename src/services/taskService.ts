import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from 'src/entities/task';
import { AccessLevel } from 'src/enums/access.level';
import { Category } from 'src/enums/category';
import { DeleteResult, Repository } from 'typeorm';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async add(
    name: string,
    completion: number,
    category: Category,
    accessLevel: AccessLevel,
    creatorId: number,
  ): Promise<Task> {
    const newTask = this.tasksRepository.create({
      name,
      completion,
      category,
      accessLevel,
      creatorId,
    });
    return await this.tasksRepository.save(newTask);
  }

  async edit(
    taskId: number,
    name?: string,
    completion?: number,
    category?: Category,
    accessLevel?: AccessLevel,
    isActive?: boolean,
  ): Promise<Task> {
    const foundTask = await this.tasksRepository.findOneBy({ id: taskId });
    if (!foundTask) {
      throw new NotFoundException(`Task with ID ${taskId} not found.`);
    }
    const updatedTask = this.tasksRepository.merge(foundTask, {
      name: name ?? foundTask.name,
      completion: completion ?? foundTask.completion,
      category: category ?? foundTask.category,
      accessLevel: accessLevel ?? foundTask.accessLevel,
      isActive: isActive ?? foundTask.isActive,
    });
    return this.tasksRepository.save(updatedTask);
  }

  async remove(id: number): Promise<void> {
    const result: DeleteResult = await this.tasksRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Task with ID ${id} not found.`);
    }
  }

  async findAll(): Promise<Task[]> {
    return this.tasksRepository.find();
  }
}
