import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity.js";

@Entity('productos')
export class Producto {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({length: 200})
    nombre: string;

    @Column({type: 'text'})
    descripcion: string;

    @Column({type: 'decimal', precision: 12, scale: 2})
    precio_venta_actual: number;

    @Column({length: 255, nullable: true})
    imagen:string

    @Column()
    estado: boolean

    @ManyToOne("Categoria", "productos", {eager: true})
    categoria: Categoria
    
}
