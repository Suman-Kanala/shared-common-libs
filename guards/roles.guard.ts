import { Injectable, CanActivate, ExecutionContext, ForbiddenException, Logger, Inject, Optional } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class RolesGuard implements CanActivate {
  private readonly logger = new Logger(RolesGuard.name);
  constructor(
    @Inject(Reflector) private reflector: Reflector,
    @Inject(getModelToken('User')) @Optional() private userModel?: Model<any>,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const roles = this.reflector.get<string[]>('roles', context.getHandler());
    if (!roles || roles.length === 0) return true;
    const request = context.switchToHttp().getRequest<Request>();
    const auth = (request as any).auth;
    if (!auth?.userId) throw new ForbiddenException('Not authenticated');
    if (!this.userModel) throw new ForbiddenException('User model not available');
    let dbUser = (request as any).dbUser;
    if (!dbUser) {
      dbUser = await this.userModel.findOne({ auth0Id: auth.userId });
      if (!dbUser) throw new ForbiddenException('User not found');
      (request as any).dbUser = dbUser;
    }
    if (!roles.includes(dbUser.role)) throw new ForbiddenException(`Role "${dbUser.role}" not authorized`);
    return true;
  }
}
