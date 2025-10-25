import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role, RoleHierarchy } from 'src/enums/role';
import { ROLES_KEY } from './roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  private readonly logger = new Logger(RolesGuard.name);

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    const userBaseRole: Role = user.role;
    this.logger.log({ userBaseRole });

    if (!userBaseRole || !RoleHierarchy[userBaseRole]) {
      return false;
    }

    const userInheritedRoles: Role[] = RoleHierarchy[userBaseRole];

    return requiredRoles.some((requiredRole) =>
      userInheritedRoles.includes(requiredRole),
    );
  }
}
