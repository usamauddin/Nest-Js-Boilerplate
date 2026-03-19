import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(
    private jwtService: JwtService,
    private eventEmitter: EventEmitter2,
    private prismaService: PrismaService,
  ) {}

  async login() {
    try {
      const token = await this.jwtService.signAsync(
        {
          user_id: 1,
        },
        { expiresIn: '7d' },
      );

      this.eventEmitter.emit('user.invite', {});
    } catch (error) {}
  }

  async verifyToken(token) {
    try {
      await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  // const isMatch = bcrypt.compareSync(body?.password, user?.password);
  // password: await bcrypt.hash(body?.password, 10),
}
