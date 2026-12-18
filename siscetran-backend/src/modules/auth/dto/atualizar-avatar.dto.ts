import { ApiProperty } from '@nestjs/swagger';
import { IsIn } from 'class-validator';

const MODELOS_AVATAR = ['curto', 'longo', 'cacheado', 'crespo', 'careca'];
const TONS_PELE = ['clara', 'media', 'escura', 'retinta'];
const FUNDOS_AVATAR = ['azul', 'coral', 'verde', 'lilas', 'amarelo', 'grafite'];

export class AtualizarAvatarDto {
  @ApiProperty({ enum: MODELOS_AVATAR })
  @IsIn(MODELOS_AVATAR)
  avatarModelo: string;

  @ApiProperty({ enum: TONS_PELE })
  @IsIn(TONS_PELE)
  avatarPele: string;

  @ApiProperty({ enum: FUNDOS_AVATAR })
  @IsIn(FUNDOS_AVATAR)
  avatarFundo: string;
}
