import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoriaDto } from './dto/create-categoria.dto.js';
import { UpdateCategoriaDto } from './dto/update-categoria.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from './entities/categoria.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class CategoriaService {

  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>
  ){}

  create(createCategoriaDto: CreateCategoriaDto) {
    const categoria = this.categoriaRepository.create(createCategoriaDto);
    return this.categoriaRepository.save(categoria);
  }

  findAll() {
    return this.categoriaRepository.find();
  }

  async findOne(id: number) {
    const categoria = await this.categoriaRepository.findOne({
      where: {id}
    });

    if(!categoria){
      throw new NotFoundException('Categoria con ID no encontrada');
    }
    return categoria;

  }

  async update(id: number, updateCategoriaDto: UpdateCategoriaDto) {

    const categoria = await this.findOne(id);
    Object.assign(categoria, updateCategoriaDto);
    return this.categoriaRepository.save(categoria);
    
  }

  async remove(id: number) {
    const categoria = await this.findOne(id);  

    await this.categoriaRepository.remove(categoria);

    return {
      message: 'Categoria eliminada correctamente'
    }
  }
}
