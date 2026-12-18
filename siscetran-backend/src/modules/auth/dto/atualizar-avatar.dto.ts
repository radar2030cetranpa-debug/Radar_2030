import { ApiProperty } from '@nestjs/swagger';
import { IsIn, Matches } from 'class-validator';

const MODELOS_AVATAR = [
  'neutro-curto',
  'ombro-liso',
  'degrade-lateral',
  'trancas-laterais',
  'ondulado-franja',
  'cacheado-curto',
  'topete-lateral',
  'coque-franja',
  'raspado-curto',
];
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

  @ApiProperty({ example: '#3e2723' })
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  avatarCorCabelo: string;
}
