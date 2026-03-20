import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsObject, IsOptional, Min } from 'class-validator';

export class TruyVanDanhMucDto {
  @ApiPropertyOptional()
  @IsOptional()
  tim_kiem?: string;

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

export class TaoBanGhiDanhMucDto {
  @IsObject()
  du_lieu!: Record<string, unknown>;
}
