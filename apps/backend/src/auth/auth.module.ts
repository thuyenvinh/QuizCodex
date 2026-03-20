import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaService } from '../common/prisma.service';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { VaiTroGuard } from './vai-tro.guard';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_BI_MAT || 'bi_mat_quan_ly_thi_trac_nghiem',
      signOptions: { expiresIn: '8h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, VaiTroGuard, PrismaService],
  exports: [AuthService, JwtModule, PassportModule, VaiTroGuard],
})
export class AuthModule {}
