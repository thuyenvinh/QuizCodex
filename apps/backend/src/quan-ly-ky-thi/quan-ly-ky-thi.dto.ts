import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsArray, IsBoolean, IsDateString, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { ket_qua_cuoi_enum, trang_thai_ky_thi_enum } from '@prisma/client';

export class TaoKyThiDto {
  @ApiProperty()
  @IsString()
  ten_ky_thi!: string;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  ma_nam_hoc!: number;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  ma_hoc_ky!: number;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  ma_mon_hoc!: number;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  ma_lop_hoc!: number;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  ma_mau_cau_truc_de!: number;

  @ApiProperty()
  @IsDateString()
  thoi_gian_mo!: string;

  @ApiProperty()
  @IsDateString()
  thoi_gian_dong!: string;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  thoi_gian_lam_bai_phut!: number;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  so_lan_thi_toi_da!: number;

  @ApiProperty({ enum: ket_qua_cuoi_enum })
  @IsEnum(ket_qua_cuoi_enum)
  cach_lay_ket_qua_cuoi!: ket_qua_cuoi_enum;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  cho_phep_xem_lai?: boolean;
}

export class GanThiSinhDto {
  @ApiProperty({ type: [Number] })
  @IsArray()
  @ArrayNotEmpty()
  ma_hoc_sinh!: number[];
}

export class SinhDeThiDto {
  @ApiProperty({ example: 2 })
  @Type(() => Number)
  @IsInt()
  so_de_can_tao!: number;
}

export class CapNhatTrangThaiKyThiDto {
  @ApiProperty({ enum: trang_thai_ky_thi_enum })
  @IsEnum(trang_thai_ky_thi_enum)
  trang_thai!: trang_thai_ky_thi_enum;
}
