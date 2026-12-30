import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlmacenDto } from './dto/create-almacen.dto.js';
import { UpdateAlmacenDto } from './dto/update-almacen.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Almacen } from './entities/almacen.entity.js';
import { Sucursal } from '../sucursal/entities/sucursal.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class AlmacenService {

  constructor(
    @InjectRepository(Almacen)
    private almacenRepository: Repository<Almacen>,
    @InjectRepository(Sucursal)
    private sucursalRepository: Repository<Sucursal>
  ){}

  private async findSucursal(sucursalId: number) {
    const sucursal = await this.sucursalRepository.findOne({
      where: { id: sucursalId }
    });

    if(!sucursal){
      throw new BadRequestException('La sucursal no existe');
    }
    return sucursal;
  }

  async create(createAlmacenDto: CreateAlmacenDto) {
    const { sucursalId, ...restData } = createAlmacenDto;
    const sucursal = await this.findSucursal(sucursalId);

    const almacen = this.almacenRepository.create({
      ...restData,
      sucursal
    });
    return this.almacenRepository.save(almacen);
  }

  async findAll(sucursalId?: number) {
    if(sucursalId !== undefined && Number.isNaN(sucursalId)){
      throw new BadRequestException('sucursalId debe ser un número válido');
    }

    return this.almacenRepository.find({
      where: sucursalId !== undefined ? { sucursal: { id: sucursalId } } : {},
      relations: { sucursal: true }
    });
  }

  async findOne(id: number) {
    const almacen = await this.almacenRepository.findOne({
      where: { id },
      relations: { sucursal: true }
    });

    if(!almacen){
      throw new NotFoundException('Almacen con ID no encontrado');
    }
    return almacen;
  }

  async update(id: number, updateAlmacenDto: UpdateAlmacenDto) {
    const almacen = await this.findOne(id);
    const { sucursalId, ...restData } = updateAlmacenDto;

    Object.assign(almacen, restData);

    if(sucursalId !== undefined){
      almacen.sucursal = await this.findSucursal(sucursalId);
    }

    return this.almacenRepository.save(almacen);
  }

  async remove(id: number) {
    const almacen = await this.findOne(id);

    await this.almacenRepository.remove(almacen);

    return {
      message: 'Almacen eliminado correctamente'
    }
  }
}
