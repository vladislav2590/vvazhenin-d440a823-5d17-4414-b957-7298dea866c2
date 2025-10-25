import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, Logger } from '@nestjs/common';
import { env } from 'process';
import { Role } from 'src/enums/role';

export interface JwtPayload {
  sub: number; // user id
  username: string;
  userRole: Role;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  private readonly logger = new Logger(JwtStrategy.name);

  constructor() {
    const jwtSecret = env.JWT_SECRET;
    if (!jwtSecret) {
      throw Error('JWT_SECRET is not configured in environment variables.');
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  async validate(payload: JwtPayload) {
    this.logger.log({ payload });
    return {
      userId: payload.sub,
      username: payload.username,
      role: payload.userRole,
    };
  }
}
