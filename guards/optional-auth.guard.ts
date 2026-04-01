import { Injectable, CanActivate, ExecutionContext, Logger, Inject } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { verifyToken } from '@clerk/backend';
import { Request } from 'express';

@Injectable()
export class OptionalAuthGuard implements CanActivate {
  private readonly logger = new Logger(OptionalAuthGuard.name);
  constructor(@Inject(ConfigService) private configService: ConfigService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const secretKey = this.configService.get('auth.clerkSecretKey');
    if (!secretKey) { (request as any).auth = null; return true; }
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) { (request as any).auth = null; return true; }
    const token = authHeader.slice(7);
    try {
      const decoded = await verifyToken(token, { secretKey });
      (request as any).auth = { userId: decoded.sub };
      (request as any).clerkUser = decoded;
    } catch { (request as any).auth = null; }
    return true;
  }
}
