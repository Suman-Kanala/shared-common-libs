import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
export const AuthId = createParamDecorator((_: unknown, ctx: ExecutionContext): string | null => {
  const request = ctx.switchToHttp().getRequest<Request>();
  return (request as any).auth?.userId || null;
});
