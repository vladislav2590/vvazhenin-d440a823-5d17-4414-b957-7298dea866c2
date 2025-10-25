import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Task } from './task';
import { Role } from 'src/enums/role';

@Entity('Users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  login: string;

  @Column()
  password: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({
    type: 'text',
    enum: Role,
    default: Role.Editor,
  })
  userRole: Role;

  @OneToMany(() => Task, (task) => task.User)
  tasks: Task[];
}
