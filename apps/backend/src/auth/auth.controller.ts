import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { DangNhapDto, DoiMatKhauDto } from './auth.dto';
import { AuthService } from './auth.service';
import { VaiTroGuard } from './vai-tro.guard';

@ApiTags('xac-thuc')
@Controller('xac-thuc')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('dang-nhap')
  dangNhap(@Body() dto: DangNhapDto) {
    return this.authService.dangNhap(dto);
  }

  @ApiBearerAuth()
  @UseGuards(VaiTroGuard)
  @Post('doi-mat-khau')
  doiMatKhau(@Req() req: { user: { ma_nguoi_dung: string } }, @Body() dto: DoiMatKhauDto) {
    return this.authService.doiMatKhau(BigInt(req.user.ma_nguoi_dung), dto);
  }


  @ApiBearerAuth()
  @UseGuards(VaiTroGuard)
  @Post('dang-xuat')
  dangXuat() {
    return { thong_bao: 'Đăng xuất thành công ở phía máy khách. Hãy xóa access token đang lưu.' };
  }

  @ApiBearerAuth()
  @UseGuards(VaiTroGuard)
  @Get('ho-so')
  hoSo(@Req() req: { user: Record<string, unknown> }) {
    return req.user;
  }
}
