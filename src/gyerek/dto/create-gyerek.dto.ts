import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsString } from "class-validator";

/**
 * Létrehoz egy új gyereket.
 */
export class CreateGyerekDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({
      description:"A gyerek neve",
      example:"Krisztrián"
    })
    nev: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
      description:"A gyerek címe",
      example:"Budapest, Fő utca 1."
    })
    cim: string;

    @IsBoolean()
    @IsNotEmpty()
    @ApiProperty({
      description:"A gyermek jó vagy rossz volt-e az év során",
      example:true
    })
    jorossz: boolean;
}
