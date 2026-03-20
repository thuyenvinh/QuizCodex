import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class DangNhapDto {
  @ApiProperty({ example: 'admin' })
  @IsString()
  @IsNotEmpty()
  ten_dang_nhap!: string;

  @ApiProperty({ example: 'Admin@123' })
  @IsString()
  @MinLength(8)
  mat_khau!: string;
}

export class DoiMatKhauDto {
  @ApiProperty()
  @IsString()
  @MinLength(8)
  mat_khau_hien_tai!: string;

  @ApiProperty()
  @IsString()
  @MinLength(8)
  mat_khau_moi!: string;
}
