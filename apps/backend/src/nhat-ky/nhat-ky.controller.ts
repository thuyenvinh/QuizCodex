import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { VaiTroGuard } from '../auth/vai-tro.guard';
import { NhatKyService } from './nhat-ky.service';

@ApiTags('nhat-ky')
@ApiBearerAuth()
@UseGuards(VaiTroGuard)
@Controller('nhat-ky')
export class NhatKyController {
  constructor(private readonly service: NhatKyService) {}

  @Get('he-thong')
  nhatKyHeThong() {
    return this.service.nhatKyHeThong();
  }

  @Get('nhap-excel')
  nhatKyNhapExcel() {
    return this.service.nhatKyNhapExcel();
  }

  @Get('xuat-excel')
  nhatKyXuatExcel() {
    return this.service.nhatKyXuatExcel();
  }
}
