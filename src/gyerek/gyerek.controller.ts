import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { GyerekService } from './gyerek.service';
import { CreateGyerekDto } from './dto/create-gyerek.dto';
import { UpdateGyerekDto } from './dto/update-gyerek.dto';
import {ApiBearerAuth, ApiParam, ApiResponse} from '@nestjs/swagger';
import { GyerekEntity } from './entities/gyerek.entity';


/**
 * A gyerekekhez kapcsolódó végpontok.
 */
@Controller('gyerek')
@ApiBearerAuth()
export class GyerekController {
  constructor(private readonly gyerekService: GyerekService) {}

  @Post()
  /**
  * Létrehoz egy új gyereket a rendszerben a megadott adatok alapján.
  */
 @ApiResponse({
  status: 200,
  description: 'Sikeres lekérdezés (üres lista esetén is)',
  type: GyerekEntity,
  isArray: true,
})
@ApiResponse({
  status: 400,
  description: 'Hibás kérés',
})
@ApiResponse({
  status: 500,
  description: 'Szerver hiba',
})
 create(@Body() createGyerekDto: CreateGyerekDto) {
    return this.gyerekService.create(createGyerekDto);
  }


  @Get()
  @ApiResponse({
  status: 200,
  description: 'Sikeres lekérdezés',
  type: GyerekEntity,
})
@ApiResponse({
  status: 400,
  description: 'Hibás kérés (érvénytelen ID)',
})
@ApiResponse({
  status: 404,
  description: 'Nem található gyerek',
})
@ApiResponse({
  status: 500,
  description: 'Szerver hiba',
})
  /**
   * Visszaadja az összes gyereket a rendszerben. 
   */
  findAll() {
    return this.gyerekService.findAll();
  }


  @Get(':id')
  /**
   * Vissza ad egy gyereket az ID alapján.
   */
  @ApiParam({
    name:"ID",
    description:"A gyerek egyedi ID-je",
    type: Number,
    example: 12
  })
  @ApiResponse({
    status: 200,
    description:'Sikeres lekérdezés',
    type: GyerekEntity,
    isArray: true
  })
  @ApiResponse({
    status: 204,
    description:'Nincs gyerek a rendszerben',
    type: GyerekEntity,
    isArray: true
  })
  @ApiResponse({
    status:400,
    description:'Hibás kérés',
  })
  @ApiResponse({
    status:404,
    description:'Nem található gyerek',
  })
  @ApiResponse({
    status:500,
    description:'Szerver hiba',
  })
  findOne(@Param('id') id: string) {
    return this.gyerekService.findOne(+id);
  }

  @Patch(':id')
  /**
   * Frissíti egy gyerek adatait az ID alapján a megadott adatokkal.
   */
  @ApiResponse({
    status: 200,
    description:'Sikeres frissítés',
    type: GyerekEntity,
  })
  @ApiResponse({
    status:400,
    description:'Hibás kérés',
  })
  @ApiResponse({
    status:404,
    description:'Nem található gyerek',
  })
  @ApiResponse({
    status:500,
    description:'Szerver hiba',
  })
  update(@Param('id') id: string, @Body() updateGyerekDto: UpdateGyerekDto) {
    return this.gyerekService.update(+id, updateGyerekDto);
  }

  @Delete(':id')
  /**
   * Töröl egy gyereket az ID alapján a rendszerből.
   */
  @ApiResponse({
    status: 200,
    description: 'Sikeres törlés',
  })
  @ApiResponse({
    status:400,
    description: "Érvénytelen ID formátum"
  })
  @ApiResponse({
    status:404,
    description:"Nincs ilyen ID vagy már törölve van"
  })
  @ApiResponse({
    status:409,
    description:"Reláció miatt nem törölhető"
  })
  @ApiResponse({
    status:500,
    description:"Szerverhiba"
  })
  remove(@Param('id') id: string) {
    return this.gyerekService.remove(+id);
  }

  @Put(':id/jatek/:jatekId')
  /**
   * Lekér egy gyerekhez kapcsolt játékot ID alapján.
   */
  @ApiResponse({
    status:200,
    description:"Kapcsolat létrejött"
  })
  @ApiResponse({
    status: 204,
    description: "Sikeres művelet"
  })
  @ApiResponse({
    status: 400,
    description:"Érvénytelen ID formátum"
  })
  @ApiResponse({
    status:409,
    description:"Ütközés van a relációban"
  })
  @ApiResponse({
    status: 500,
    description:"Szerverhiba."
  })
  addJatekToGyerek(@Param('id') id: string, @Param('jatekId') jatekId: string) {
    return this.gyerekService.addJatek(+id, +jatekId);
  }

  @Delete(':id/jatek/:jatekId')
  /**
   * Töröl egy játékot a gyerektől ID alapján
   */
  @ApiResponse({
    status:200,
    description:"Kapcsolat sikeresen törölve"
  })
  @ApiResponse({
    status: 204,
    description: "Sikeres művelet"
  })
  @ApiResponse({
    status: 400,
    description:"Érvénytelen ID formátum"
  })
  @ApiResponse({
    status:404,
    description:"Nincs ilyen gyerek vagy játék"
  })
  @ApiResponse({
    status:409,
    description:"Nincs ilyen kapcsolat a relációban"
  })
  @ApiResponse({
    status: 500,
    description:"Szerverhiba."
  })
  removeJatekFromGyerek(@Param('id') id: string, @Param('jatekId') jatekId: string) {
    return this.gyerekService.removeJatek(+id, +jatekId);
  }
}
