import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateSucursalDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nombre: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    direccion: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(22)
    telefono: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    ciudad: string;
}
