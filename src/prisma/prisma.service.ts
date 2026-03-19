import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client';
import 'dotenv/config';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super(); // Prisma client initialized  add some collections and keys to avoid error
  }

  async onModuleInit() {
    await this.$connect();
    console.log('Connected to MongoDB');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('Disconnected from MongoDB');
  }
}
