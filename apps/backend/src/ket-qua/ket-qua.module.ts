import { Module } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { KetQuaController } from './ket-qua.controller';
import { KetQuaService } from './ket-qua.service';

@Module({
  controllers: [KetQuaController],
  providers: [KetQuaService, PrismaService],
})
export class KetQuaModule {}
