import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Producto } from "../../producto/entities/producto.entity.js";

@Entity()
export class Categoria {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({length: 100})
    nombre:string

    @Column({type: 'text', nullable: true})
    descripcion: string;

    @OneToMany("Producto", "categoria")
    productos: Producto[];
}
