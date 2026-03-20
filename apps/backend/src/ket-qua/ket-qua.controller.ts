import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { VaiTro } from '../auth/vai-tro.decorator';
import { VaiTroGuard } from '../auth/vai-tro.guard';
import { ChamTuLuanDto } from './ket-qua.dto';
import { KetQuaService } from './ket-qua.service';

@ApiTags('ket-qua-va-cham-bai')
@ApiBearerAuth()
@UseGuards(VaiTroGuard)
@Controller('ket-qua')
export class KetQuaController {
  constructor(private readonly service: KetQuaService) {}

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Post('luot-thi/:ma_luot_thi/cham-tu-luan')
  chamTuLuan(
    @Param('ma_luot_thi') ma_luot_thi: string,
    @Req() req: { user: { ma_nguoi_dung: string } },
    @Body() dto: ChamTuLuanDto,
  ) {
    return this.service.chamTuLuan(BigInt(ma_luot_thi), BigInt(req.user.ma_nguoi_dung), dto);
  }

  @Get('hoc-sinh/:ma_hoc_sinh')
  ketQuaTheoHocSinh(@Param('ma_hoc_sinh') ma_hoc_sinh: string) {
    return this.service.ketQuaTheoHocSinh(BigInt(ma_hoc_sinh));
  }

  @Get('lop-hoc/:ma_lop_hoc')
  ketQuaTheoLop(@Param('ma_lop_hoc') ma_lop_hoc: string) {
    return this.service.ketQuaTheoLop(BigInt(ma_lop_hoc));
  }

  @Get('ky-thi/:ma_ky_thi/pho-diem')
  thongKePhoDiem(@Param('ma_ky_thi') ma_ky_thi: string) {
    return this.service.thongKePhoDiem(BigInt(ma_ky_thi));
  }

  @Get('ky-thi/:ma_ky_thi/ty-le-dung-sai')
  tyLeDungSai(@Param('ma_ky_thi') ma_ky_thi: string) {
    return this.service.tyLeDungSaiCauHoi(BigInt(ma_ky_thi));
  }
}
