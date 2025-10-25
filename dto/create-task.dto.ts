import { IsString, IsInt, Min, Max, IsEnum, IsNumber } from 'class-validator';
import { AccessLevel } from 'src/enums/access.level';
import { Category } from 'src/enums/category';

export class CreateTaskDto {
  @IsString()
  name: string;

  @IsInt()
  @Min(0)
  @Max(100)
  completion: number;

  @IsEnum(Category)
  category: Category;

  @IsEnum(AccessLevel)
  accessLevel: AccessLevel;
}
