import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Sucursal } from "../../sucursal/entities/sucursal.entity.js";

@Entity()
export class Almacen {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({length: 100})
    nombre: string

    @Column({length: 100, nullable: true})
    codigo: string;

    @Column({type: 'text', nullable: true})
    descripcion: string;

    @ManyToOne("Sucursal", "almacenes")
    sucursal: Sucursal   

}
