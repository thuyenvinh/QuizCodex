import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class ChamTuLuanDto {
  @ApiProperty()
  @Type(() => Number)
  @IsNumber()
  diem_tu_luan!: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  nhan_xet?: string;
}
