import { Injectable } from '@nestjs/common';
import { CreateGyerekDto } from './dto/create-gyerek.dto';
import { UpdateGyerekDto } from './dto/update-gyerek.dto';
import { PrismaService } from 'src/prisma.service';

/**
 * A gyerekeket kezelő osztály
 */
@Injectable()
export class GyerekService {
  constructor(private readonly db: PrismaService) {}

  /**
   * Új gyerek létrehozása. 
   * @param createGyerekDto A gyerek létrehozásának DTO-ja.
   * @param createGyerekDto.nev A gyerek neve.
   * @param createGyerekDto.cim A gyerek címe.
   * @param createGyerekDto.jorossz A gyerek jó vagy rossz volt-e az év során.
   * @returns 
   */
  async create(createGyerekDto: CreateGyerekDto) {
    return this.db.gyerek.create({
      data: {
        nev: createGyerekDto.nev,
        cim: createGyerekDto.cim,
        jorossz: createGyerekDto.jorossz,
      },
    });
  }

  /**
   * Visszaadja az összes gyereket a rendszerben.
   * @returns 
   */
  async findAll() {
    return await this.db.gyerek.findMany();
  }

  /**
   * Visszaad egy gyereket az ID alapján.
   * @param id A gyerek egyedi azonosítója.
   * @returns
   */
  async findOne(id: number) {
    const gyerek = await this.db.gyerek.findUnique({
      where: { id },
    });
    
    if (!gyerek) {
      return { statusCode: 404, message: 'Gyerek nem található' };
    }
    
    return gyerek;
  }


  /**
   * Frissíti egy gyerek adatait az ID alapján a megadott adatokkal.
   * @param id A gyerek egyedi azonosítója.
   * @param updateGyerekDto A gyerek frissítésének DTO-ja.
   * @returns
   */
  async update(id: number, updateGyerekDto: UpdateGyerekDto) {
    const res = await this.db.gyerek.updateMany({
      where: { id },
      data: {
        nev: updateGyerekDto.nev,
        cim: updateGyerekDto.cim,
        jorossz: updateGyerekDto.jorossz,
      },
    });
    
    if (res.count === 0) {
      return { statusCode: 404, message: 'Gyerek nem található' };
    }
    
    return { updated: res.count };
  }


  /**
   * Töröl egy gyereket az ID alapján a rendszerből.
   * @param id A gyerek egyedi azonosítója, amelyet törölni szeretnénk. Először törli a gyerekhez kapcsolódó játékokat, majd magát a gyereket. Ha a gyerek nem található, 404-es státuszkódot ad vissza. Egyébként visszaadja, hogy hány gyereket töröltünk (elvileg mindig 1-et).
   * @returns 
   */
  async remove(id: number) {
    await this.db.gyerekJatekok.deleteMany({
      where: { gyerekId: id },
    });
    
    const res = await this.db.gyerek.deleteMany({
      where: { id },
    });
    
    if (res.count === 0) {
      return { statusCode: 404, message: 'Gyerek nem található'};
    }
    
    return { deleted: res.count };
  }

  /**
   * Lekér egy gyerekhez kapcsolt játékot ID alapján.
  * @param gyerekId A gyerek egyedi azonosítója, amelyhez a játékot hozzá szeretnénk adni.
  * @param jatekId A játék egyedi azonosítója, amelyet hozzá szeretnénk adni a gyerekhez.
   * @returns
   */
  async addJatek(gyerekId: number, jatekId: number) {
    return await this.db.gyerekJatekok.create({
      data: {
        gyerekId,
        jatekId,
      },
    });
  }


  /**
   * Töröl egy játékot a gyerektől ID alapján.
   * @param gyerekId A gyerek egyedi azonosítója, amelyhez a játékot el szeretnénk távolítani.
   * @param jatekId A játék egyedi azonosítója, amelyet el szeretnénk távolítani a gyerektől.
   * @returns
   */
  async removeJatek(gyerekId: number, jatekId: number) {
    const result = await this.db.gyerekJatekok.deleteMany({
      where: {
        gyerekId,
        jatekId,
      },
    });
    return { deleted: result.count };
  }
}
