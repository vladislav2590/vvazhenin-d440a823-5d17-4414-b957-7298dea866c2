import {
  IsString,
  IsInt,
  Min,
  Max,
  IsEnum,
  IsOptional,
  isBoolean,
  IsBoolean,
} from 'class-validator';
import { AccessLevel } from 'src/enums/access.level';
import { Category } from 'src/enums/category';

export class EditTaskDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  completion?: number;

  @IsOptional()
  @IsEnum(Category)
  category?: Category;

  @IsOptional()
  @IsEnum(AccessLevel)
  accessLevel?: AccessLevel;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
