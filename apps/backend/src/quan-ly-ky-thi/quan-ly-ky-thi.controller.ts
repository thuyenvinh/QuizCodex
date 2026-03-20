import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { VaiTro } from '../auth/vai-tro.decorator';
import { VaiTroGuard } from '../auth/vai-tro.guard';
import { CapNhatTrangThaiKyThiDto, GanThiSinhDto, SinhDeThiDto, TaoKyThiDto } from './quan-ly-ky-thi.dto';
import { QuanLyKyThiService } from './quan-ly-ky-thi.service';

@ApiTags('quan-ly-ky-thi')
@ApiBearerAuth()
@UseGuards(VaiTroGuard)
@Controller('ky-thi')
export class QuanLyKyThiController {
  constructor(private readonly service: QuanLyKyThiService) {}

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Get()
  danhSach() {
    return this.service.danhSach();
  }

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Post()
  tao(@Req() req: { user: { ma_nguoi_dung: string } }, @Body() dto: TaoKyThiDto) {
    return this.service.tao(dto, BigInt(req.user.ma_nguoi_dung));
  }

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Post(':ma_ky_thi/gan-thi-sinh')
  ganThiSinh(@Param('ma_ky_thi') ma_ky_thi: string, @Body() dto: GanThiSinhDto) {
    return this.service.ganThiSinh(BigInt(ma_ky_thi), dto);
  }

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Post(':ma_ky_thi/sinh-de-thi')
  sinhDeThi(@Param('ma_ky_thi') ma_ky_thi: string, @Body() dto: SinhDeThiDto) {
    return this.service.sinhDeThi(BigInt(ma_ky_thi), dto);
  }

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Patch(':ma_ky_thi/trang-thai')
  capNhatTrangThai(@Param('ma_ky_thi') ma_ky_thi: string, @Body() dto: CapNhatTrangThaiKyThiDto) {
    return this.service.capNhatTrangThai(BigInt(ma_ky_thi), dto);
  }

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Get('cham-tu-luan/danh-sach')
  danhSachChamTuLuan() {
    return this.service.danhSachChamTuLuan();
  }
}
