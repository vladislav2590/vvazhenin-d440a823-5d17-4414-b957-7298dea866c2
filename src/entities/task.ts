import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

import { Category } from 'src/enums/category';
import { AccessLevel } from 'src/enums/access.level';
import { User } from './user';

@Entity('Tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('integer')
  completion: number;

  @Column({
    type: 'text',
    enum: Category,
    default: Category.Personal,
  })
  category: Category;

  @Column({
    type: 'text',
    enum: AccessLevel,
    default: AccessLevel.Private,
  })
  accessLevel: AccessLevel;

  @Column({ default: true })
  isActive: boolean;

  @Column()
  creatorId: number;

  @ManyToOne(() => User, (user) => user.tasks)
  User: User;
}
export { AccessLevel, Category };
