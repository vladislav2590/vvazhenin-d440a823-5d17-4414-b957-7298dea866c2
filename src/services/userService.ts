import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user';
import { Repository } from 'typeorm';
import bcrypt from 'bcrypt';
import { PasswordHashingHelper } from 'src/helpers/password.helper';
import { Role } from 'src/enums/role';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(
    login: string,
    firstName: string,
    lastName: string,
    userRole: Role,
    passwordFromDto: string,
  ): Promise<User> {
    const hashedPassword =
      await PasswordHashingHelper.hashPassword(passwordFromDto);

    const newUser = this.userRepo.create({
      login: login,
      password: hashedPassword,
      firstName: firstName,
      lastName: lastName,
      userRole: userRole,
    });

    return this.userRepo.save(newUser);
  }

  async findOne(login: string): Promise<User> {
    const foundUser = await this.userRepo.findOneBy({
      login: login,
    });

    if (!foundUser) {
      throw new Error('User with following login and was not found');
    }
    return foundUser;
  }
}
