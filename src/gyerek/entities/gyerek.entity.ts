import { Gyerek } from "generated/prisma/client";

export class GyerekEntity implements Gyerek {
  
  /**
   * A gyerek neve
   * @example "Krisztrián"
   */
  nev:string;

  /**
   * A gyerek címe
   * @example "Budapest, Fő utca 1."
   */
  cim:string;

  /**
   * A gyerek jó vagy rossz volt-e az év során
   * @example true
   */
  jorossz:boolean;

  /**
   * A gyerek egyedi azonosítója
   * @example 12
   */
  id: number;
}
