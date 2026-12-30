import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

export class CreateAlmacenDto {
    @ApiProperty()
    @IsString({message: "El nombre del almacén debe ser una cadena de texto"})
    @IsNotEmpty({message: "El nombre del almacén no puede estar vacío"})
    @MaxLength(100, {message: "El nombre del almacén no debe exceder los 100 caracteres"})
    nombre: string;

    @ApiProperty({required: false})
    @IsOptional()
    @IsString({message: "El código del almacén debe ser una cadena de texto"})
    @MaxLength(100, {message: "El código del almacén no debe exceder los 100 caracteres"})
    codigo?: string;

    @ApiProperty({required: false})
    @IsOptional()
    @IsString({message: "La descripción del almacén debe ser una cadena de texto"})
    descripcion?: string;

    @ApiProperty()
    @IsInt({message: "El Id de la sucursal debe ser un número entero"})
    @IsNotEmpty({message: "El Id de la sucursal no puede estar vacío"})
    sucursalId: number;
}
