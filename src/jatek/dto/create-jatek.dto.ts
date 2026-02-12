import { IsNotEmpty, IsNumber, IsString, IsEnum } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { Anyag } from "generated/prisma/enums";

export class CreateJatekDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({
      description:"A játék neve",
      example:"Lego"
    })
    megnevezes: string;

    @IsEnum(Anyag)
    @IsNotEmpty()
    @ApiProperty({
      description:"A játék anyaga",
      example:"fa"
    })
    anyag: Anyag;

    @IsNumber()
    @IsNotEmpty()
    @ApiProperty({
      description:"A játék súlya",
      example:2,
    })
    suly: number;
}
