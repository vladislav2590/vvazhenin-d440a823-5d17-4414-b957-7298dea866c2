import { SetMetadata } from '@nestjs/common';
import { Role } from 'src/enums/role';

// Ключ, по которому Guard будет искать метаданные
export const ROLES_KEY = 'roles';

// Декоратор для установки необходимых ролей
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
