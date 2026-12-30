import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { In, Repository } from 'typeorm';
import { User } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from "bcrypt"
import { Role } from '../roles/entities/role.entity.js';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Role)
    private roleRepository: Repository<Role>
  ){

  }

  async create(createUserDto: CreateUserDto) {

    console.log(createUserDto);
    // rest operator
    const { email, name, roleIds, ...restData } = createUserDto;

    // verificar si ya existe el correo en la BD
    const existeCorreo = await this.userRepository.findOne({where: {email: email}});
    if(existeCorreo){
      throw new BadRequestException('El correo ya está en uso');
    }

    // asignar roles a usuario
    let roles: Role[] = [];
    if(roleIds && roleIds.length > 0){
      roles = await this.roleRepository.find({where: {id: In(roleIds)}})
      if(roles.length !== roleIds.length){
        throw new BadRequestException('Uno o más rolesIds no son válidos');
      }
    }

    // Encriptar con bcrypt
    const hashPassword = await bcrypt.hash(restData.password, 12);

    // guardar usuario
    const nuevoUser = this.userRepository.create({
      name,
      email,
      password: hashPassword
    });

    return await this.userRepository.save(nuevoUser);
  }

  async findAll() {
     return await this.userRepository.find({select: {
      id: true,
      name: true,
      email: true,
      status: true,
      roles: true
     }}); // select * from users
  }

  async findOne(id: string) {
    const usuario = await this.userRepository.findOneBy({id: id});
    if(!usuario){
      throw new NotFoundException("El usuario no se encuentra en la BD");
    }
    return usuario;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    // verificar si existe el usuario
    const usuario = await this.findOne(id)

    // separar los datos
    const { email, password, ...restData } = updateUserDto

    // hashear password
    if(password){
      usuario.password = await bcrypt.hash(password, 12)
    }

    // Actualizar datos
    Object.assign(usuario, restData);

    if(email) {
      usuario.email = email;
    }
    return await this.userRepository.save(usuario)
  }

  async remove(id: string) {
  // verificar si existe el usuario
    const usuario = await this.findOne(id);

    this.userRepository.remove(usuario);

    return {mensaje: 'Usuario eliminado correctamente', id};
  }

  async findOneByEmail(email: string){
    const usuario = await this.userRepository.findOneBy({email: email});
    if(!usuario){
      throw new NotFoundException("El usuario no se encuentra en la BD");
    }
    return usuario;
  }
}
