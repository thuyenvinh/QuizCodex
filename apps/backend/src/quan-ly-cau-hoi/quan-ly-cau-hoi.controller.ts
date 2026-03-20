import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, Res, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Response } from 'express';
import { VaiTro } from '../auth/vai-tro.decorator';
import { VaiTroGuard } from '../auth/vai-tro.guard';
import { TaoCauHoiDto, TruyVanCauHoiDto } from './quan-ly-cau-hoi.dto';
import { QuanLyCauHoiService } from './quan-ly-cau-hoi.service';

@ApiTags('quan-ly-cau-hoi')
@ApiBearerAuth()
@UseGuards(VaiTroGuard)
@Controller('cau-hoi')
export class QuanLyCauHoiController {
  constructor(private readonly service: QuanLyCauHoiService) {}

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Get()
  danhSach(@Query() query: TruyVanCauHoiDto) {
    return this.service.danhSach(query);
  }

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Post()
  tao(@Req() req: { user: { ma_nguoi_dung: string } }, @Body() dto: TaoCauHoiDto) {
    return this.service.tao(dto, BigInt(req.user.ma_nguoi_dung));
  }

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Patch(':ma_cau_hoi')
  capNhat(@Param('ma_cau_hoi') ma_cau_hoi: string, @Body() dto: TaoCauHoiDto) {
    return this.service.capNhat(BigInt(ma_cau_hoi), dto);
  }

  @VaiTro('quan_tri_he_thong')
  @Delete(':ma_cau_hoi')
  xoa(@Param('ma_cau_hoi') ma_cau_hoi: string) {
    return this.service.xoa(BigInt(ma_cau_hoi));
  }

  @VaiTro('quan_tri_he_thong', 'giao_vien', 'can_bo_khao_thi')
  @Get('xuat/excel')
  async xuatExcel(@Res() res: Response) {
    const tep = await this.service.xuatExcel();
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="cau-hoi.xlsx"');
    res.send(tep);
  }
}
