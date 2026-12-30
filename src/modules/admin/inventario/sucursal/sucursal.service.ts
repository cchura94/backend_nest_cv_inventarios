import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSucursalDto } from './dto/create-sucursal.dto.js';
import { UpdateSucursalDto } from './dto/update-sucursal.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Sucursal } from './entities/sucursal.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class SucursalService {

  constructor(
    @InjectRepository(Sucursal)
    private sucursalRepository: Repository<Sucursal>
  ){}

  create(createSucursalDto: CreateSucursalDto) {
    const sucursal = this.sucursalRepository.create(createSucursalDto);
    return this.sucursalRepository.save(sucursal);
  }

  findAll() {
    return this.sucursalRepository.find();
  }

  async findOne(id: number) {
    const sucursal = await this.sucursalRepository.findOne({
      where: {id}
    });

    if(!sucursal){
      throw new NotFoundException('Sucursal con ID no encontrada');
    }
    return sucursal;
  }

  async update(id: number, updateSucursalDto: UpdateSucursalDto) {
    const sucursal = await this.findOne(id);
    Object.assign(sucursal, updateSucursalDto);
    return this.sucursalRepository.save(sucursal);
  }

  async remove(id: number) {
    const sucursal = await this.findOne(id);

    await this.sucursalRepository.remove(sucursal);

    return {
      message: 'Sucursal eliminada correctamente'
    }
  }
}
