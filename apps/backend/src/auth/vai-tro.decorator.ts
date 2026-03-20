import { SetMetadata } from '@nestjs/common';

export const VAI_TRO_KEY = 'vai_tro';
export const VaiTro = (...vai_tro: string[]) => SetMetadata(VAI_TRO_KEY, vai_tro);
