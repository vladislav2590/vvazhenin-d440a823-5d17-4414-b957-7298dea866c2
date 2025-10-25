import { Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from './userService';
import { PasswordHashingHelper } from 'src/helpers/password.helper';
import { User } from 'src/entities/user';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  private readonly logger = new Logger(AuthService.name);

  async validateUser(login: string, pass: string): Promise<any> {
    const user = await this.usersService.findOne(login);
    if (
      user &&
      (await PasswordHashingHelper.comparePassword(pass, user.password))
    ) {
      this.logger.log('success');
      const { password, ...result } = user;
      return result;
    }
    this.logger.log('no success');
    return null;
  }

  async login(user: User) {
    this.logger.log('loggin in');
    this.logger.log(user);
    const payload = {
      username: user.login,
      sub: user.id,
      userRole: user.userRole,
    };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
