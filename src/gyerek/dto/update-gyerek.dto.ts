import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateGyerekDto } from './create-gyerek.dto';

/**
 * Frissít egy meglévő gyereket.
 */
export class UpdateGyerekDto extends PartialType(CreateGyerekDto) {
  @ApiProperty({
    description: 'A gyerek neve',
    example: 'Krisztrián',
    required: false
  })
  nev?: string;

  @ApiProperty({
    description: 'A gyerek címe',
    example: 'Budapest, Fő utca 1.',
    required: false
  })
  cim?: string;

  @ApiProperty({
    description: 'A gyermek jó vagy rossz volt-e az év során',
    example: true,
    required: false
  })
  jorossz?: boolean;
}
