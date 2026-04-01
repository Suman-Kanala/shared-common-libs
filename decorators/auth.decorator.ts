import { UseGuards, applyDecorators, createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { ClerkAuthGuard } from '../guards/clerk-auth.guard.js';
import { OptionalAuthGuard } from '../guards/optional-auth.guard.js';
export const Auth = () => UseGuards(ClerkAuthGuard);
export const OptionalAuth = () => UseGuards(OptionalAuthGuard);
export const Public = () => applyDecorators();
export const AuthId = createParamDecorator((_: unknown, ctx: ExecutionContext): string | null => {
  const request = ctx.switchToHttp().getRequest<Request>();
  return (request as any).auth?.userId || null;
});
