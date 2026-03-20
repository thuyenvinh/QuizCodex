import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsBoolean, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min, ValidateNested } from 'class-validator';

export class LuaChonCauHoiDto {
  @ApiProperty()
  @IsString()
  ky_hieu_lua_chon!: string;

  @ApiProperty()
  @IsString()
  noi_dung_lua_chon!: string;

  @ApiProperty()
  @IsBoolean()
  la_dap_an_dung!: boolean;
}

export class TaoCauHoiDto {
  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  ma_mon_hoc!: number;

  @ApiPropertyOptional()
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  ma_phan_mon?: number;

  @ApiPropertyOptional()
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  ma_chu_de?: number;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  ma_muc_do_nhan_thuc!: number;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  ma_loai_cau_hoi!: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  noi_dung_cau_hoi!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  huong_dan_lam_bai?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  dap_an_tu_luan_goi_y?: string;

  @ApiProperty({ default: 1 })
  @Type(() => Number)
  @IsNumber()
  diem_mac_dinh!: number;

  @ApiProperty({ type: [LuaChonCauHoiDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LuaChonCauHoiDto)
  lua_chon!: LuaChonCauHoiDto[];
}

export class TruyVanCauHoiDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  tim_kiem?: string;

  @ApiPropertyOptional()
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  ma_mon_hoc?: number;

  @ApiPropertyOptional()
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  ma_loai_cau_hoi?: number;

  @ApiPropertyOptional({ default: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  trang?: number = 1;

  @ApiPropertyOptional({ default: 10 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  kich_thuoc_trang?: number = 10;
}
