import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';
import { PrismaService } from '../common/prisma.service';
import { DangNhapDto, DoiMatKhauDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async dangNhap(dto: DangNhapDto) {
    const nguoi_dung = await this.prisma.nguoiDung.findUnique({
      where: { ten_dang_nhap: dto.ten_dang_nhap },
      include: { nguoi_dung_vai_tro: { include: { vai_tro: true } } },
    });

    if (!nguoi_dung || !(await compare(dto.mat_khau, nguoi_dung.mat_khau_bam))) {
      throw new UnauthorizedException('Tên đăng nhập hoặc mật khẩu không đúng.');
    }

    const vai_tro = nguoi_dung.nguoi_dung_vai_tro.map((item) => item.vai_tro.ma);
    const access_token = await this.jwtService.signAsync({
      ma_nguoi_dung: nguoi_dung.ma_nguoi_dung.toString(),
      ten_dang_nhap: nguoi_dung.ten_dang_nhap,
      ho_ten: nguoi_dung.ho_ten,
      vai_tro,
    });

    await this.prisma.nguoiDung.update({
      where: { ma_nguoi_dung: nguoi_dung.ma_nguoi_dung },
      data: { lan_dang_nhap_cuoi: new Date() },
    });

    await this.prisma.nhatKyHeThong.create({
      data: {
        ma_nguoi_dung: nguoi_dung.ma_nguoi_dung,
        hanh_dong: 'dang_nhap',
        doi_tuong_tac_dong: 'nguoi_dung',
        ma_doi_tuong: nguoi_dung.ma_nguoi_dung.toString(),
        noi_dung: 'Đăng nhập thành công vào hệ thống quản lý.',
      },
    });

    return {
      access_token,
      thong_tin_nguoi_dung: {
        ma_nguoi_dung: nguoi_dung.ma_nguoi_dung,
        ten_dang_nhap: nguoi_dung.ten_dang_nhap,
        ho_ten: nguoi_dung.ho_ten,
        email: nguoi_dung.email,
        vai_tro,
      },
    };
  }

  async doiMatKhau(ma_nguoi_dung: bigint, dto: DoiMatKhauDto) {
    const nguoi_dung = await this.prisma.nguoiDung.findUnique({ where: { ma_nguoi_dung } });
    if (!nguoi_dung || !(await compare(dto.mat_khau_hien_tai, nguoi_dung.mat_khau_bam))) {
      throw new UnauthorizedException('Mật khẩu hiện tại không đúng.');
    }

    const mat_khau_bam = await hash(dto.mat_khau_moi, 10);
    await this.prisma.nguoiDung.update({ where: { ma_nguoi_dung }, data: { mat_khau_bam } });
    return { thong_bao: 'Đổi mật khẩu thành công.' };
  }
}
