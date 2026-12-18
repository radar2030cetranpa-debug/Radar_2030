import { validate } from 'class-validator';
import { AtualizarAvatarDto } from './atualizar-avatar.dto';

describe('AtualizarAvatarDto', () => {
  it('aceita o modelo neutro padrão', async () => {
    const dto = Object.assign(new AtualizarAvatarDto(), {
      avatarModelo: 'neutro-curto',
      avatarPele: 'media',
      avatarFundo: 'azul',
      avatarCorCabelo: '#3e2723',
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
  });
});
