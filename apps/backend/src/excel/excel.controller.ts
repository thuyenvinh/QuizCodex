import { Controller, Get, Param, Post, Req, Res, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { VaiTroGuard } from '../auth/vai-tro.guard';
import { ExcelService } from './excel.service';

@ApiTags('excel')
@ApiBearerAuth()
@UseGuards(VaiTroGuard)
@Controller('excel')
export class ExcelController {
  constructor(private readonly excelService: ExcelService) {}

  @Get('mau/hoc-sinh')
  async mauHocSinh(@Res() res: Response, @Req() req: { user?: { ma_nguoi_dung?: string } }) {
    const tep = await this.excelService.taoMauNhapHocSinh();
    await this.excelService.ghiNhatKyXuat('mau_hoc_sinh', 'mau_hoc_sinh.xlsx', 1, req.user?.ma_nguoi_dung ? BigInt(req.user.ma_nguoi_dung) : undefined);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="mau_hoc_sinh.xlsx"');
    res.send(tep);
  }

  @Post('nhap/:loai_du_lieu')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('tep_excel'))
  nhapExcel(
    @Param('loai_du_lieu') loai_du_lieu: 'hoc_sinh' | 'giao_vien' | 'lop_hoc' | 'cau_hoi',
    @UploadedFile() tep_excel: any,
    @Req() req: { user?: { ma_nguoi_dung?: string } },
  ) {
    return this.excelService.nhapTuBuffer(loai_du_lieu, tep_excel.buffer, req.user?.ma_nguoi_dung ? BigInt(req.user.ma_nguoi_dung) : undefined);
  }
}
