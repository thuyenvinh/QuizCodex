import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { VaiTro } from '../auth/vai-tro.decorator';
import { VaiTroGuard } from '../auth/vai-tro.guard';
import { TaoBanGhiDanhMucDto, TruyVanDanhMucDto } from './danh-muc.dto';
import { DanhMucService } from './danh-muc.service';

@ApiTags('danh-muc')
@ApiBearerAuth()
@UseGuards(VaiTroGuard)
@Controller('danh-muc')
export class DanhMucController {
  constructor(private readonly danhMucService: DanhMucService) {}

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Get(':ten_danh_muc')
  danhSach(@Param('ten_danh_muc') ten_danh_muc: string, @Query() truy_van: TruyVanDanhMucDto) {
    return this.danhMucService.danhSach(ten_danh_muc, truy_van);
  }

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Post(':ten_danh_muc')
  tao(@Param('ten_danh_muc') ten_danh_muc: string, @Body() dto: TaoBanGhiDanhMucDto) {
    return this.danhMucService.tao(ten_danh_muc, dto.du_lieu);
  }

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Patch(':ten_danh_muc/:ma')
  capNhat(@Param('ten_danh_muc') ten_danh_muc: string, @Param('ma') ma: string, @Body() dto: TaoBanGhiDanhMucDto) {
    return this.danhMucService.capNhat(ten_danh_muc, BigInt(ma), dto.du_lieu);
  }

  @VaiTro('quan_tri_he_thong')
  @Delete(':ten_danh_muc/:ma')
  xoa(@Param('ten_danh_muc') ten_danh_muc: string, @Param('ma') ma: string) {
    return this.danhMucService.xoa(ten_danh_muc, BigInt(ma));
  }
}
