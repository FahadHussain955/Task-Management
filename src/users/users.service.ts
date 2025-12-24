
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(user: Partial<User>) {
    const payload = { ...user } as Partial<User>;
    if (payload.password && !/^\$2[aby]\$/.test(payload.password)) {
      payload.password = await bcrypt.hash(payload.password, 10);
    }
    const u = this.usersRepository.create(payload);
    return this.usersRepository.save(u);
  }

  findByEmail(email: string) {
    return this.usersRepository.findOne({ where: { email } });
  }

  findOne(id: string) {
    return this.usersRepository.findOne({ where: { id } });
  }

  findAll() {
    return this.usersRepository.find();
  }
}
