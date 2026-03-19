import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();

    const authHeader = request.headers['authorization'];
    console.log(authHeader);

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1]; // 'Bearer <token>'

      try {
        await this.jwtService.verifyAsync(token, {
          secret: process.env.JWT_SECRET,
        });

        const decodedToken = this.jwtService.decode(token);
        // console.log(decodedToken);

        if (request.body) {
          request.body = { ...request.body, user_id: decodedToken.user_id };
        }

        return true;
      } catch (error) {
        throw new UnauthorizedException('Session expired. Login again.');
      }
    }

    throw new UnauthorizedException('Authorization token not provided');
  }
}