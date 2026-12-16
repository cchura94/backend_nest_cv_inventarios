import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Role } from "../../roles/entities/role.entity.js";

@Entity("permissions")
export class Permission {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({nullable: true})
    name: string;

    @Column()
    action: string; // listar, guardar, mostrar, modificar, eliminar\

    @Column()
    subject: string; // User, Producto, Categoria

    @ManyToMany(() => Role, (role) => role.permissions)
    roles: Role[]

}
