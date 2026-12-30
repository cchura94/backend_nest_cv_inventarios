import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateSucursalDto {
    @ApiProperty()
    @IsString({message: "El nombre de la sucursal debe ser una cadena de texto"})
    @IsNotEmpty({message: "El nombre de la sucursal no puede estar vacío"})
    @MaxLength(100, {message: "El nombre de la sucursal no debe exceder los 100 caracteres"})
    nombre: string;

    @ApiProperty()
    @IsString({message: "La dirección de la sucursal debe ser una cadena de texto"})
    @IsNotEmpty({message: "La dirección de la sucursal no puede estar vacía"})
    @MaxLength(255, {message: "La dirección de la sucursal no debe exceder los 255 caracteres"})
    direccion: string;

    @ApiProperty()
    @IsString({message: "El teléfono de la sucursal debe ser una cadena de texto"})
    @IsNotEmpty({message: "El teléfono de la sucursal no puede estar vacío"})
    @MaxLength(22, {message: "El teléfono de la sucursal no debe exceder los 22 caracteres"})
    telefono: string;

    @ApiProperty()
    @IsString({message: "La ciudad de la sucursal debe ser una cadena de texto"})
    @IsNotEmpty({message: "La ciudad de la sucursal no puede estar vacía"})
    @MaxLength(255, {message: "La ciudad de la sucursal no debe exceder los 255 caracteres"})
    ciudad: string;
}
