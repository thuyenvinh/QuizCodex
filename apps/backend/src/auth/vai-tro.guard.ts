import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { VAI_TRO_KEY } from './vai-tro.decorator';

@Injectable()
export class VaiTroGuard extends AuthGuard('jwt') implements CanActivate {
  constructor(private readonly reflector: Reflector) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    await super.canActivate(context);
    const vaiTroCan = this.reflector.getAllAndOverride<string[]>(VAI_TRO_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!vaiTroCan?.length) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const nguoiDung = request.user as { vai_tro?: string[] } | undefined;
    const hopLe = vaiTroCan.some((vaiTro) => nguoiDung?.vai_tro?.includes(vaiTro));
    if (!hopLe) {
      throw new UnauthorizedException('Bạn không có quyền thực hiện thao tác này.');
    }
    return true;
  }
}
