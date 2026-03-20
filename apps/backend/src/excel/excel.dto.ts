import { ApiProperty } from '@nestjs/swagger';
import { IsIn } from 'class-validator';

export class NhapExcelParamDto {
  @ApiProperty({ enum: ['hoc_sinh', 'giao_vien', 'lop_hoc', 'cau_hoi'] })
  @IsIn(['hoc_sinh', 'giao_vien', 'lop_hoc', 'cau_hoi'])
  loai_du_lieu!: 'hoc_sinh' | 'giao_vien' | 'lop_hoc' | 'cau_hoi';
}
