import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { vi } from 'vitest';
import { AlmacenService } from './almacen.service.js';
import { Almacen } from './entities/almacen.entity.js';
import { Sucursal } from '../sucursal/entities/sucursal.entity.js';

describe('AlmacenService', () => {
  let service: AlmacenService;

  const mockAlmacenRepository = {
    create: vi.fn(),
    save: vi.fn(),
    find: vi.fn(),
    findOne: vi.fn(),
    remove: vi.fn(),
  };

  const mockSucursalRepository = {
    findOne: vi.fn(),
  };

  const sucursal = { id: 1, nombre: 'Sucursal Central' };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AlmacenService,
        { provide: getRepositoryToken(Almacen), useValue: mockAlmacenRepository },
        { provide: getRepositoryToken(Sucursal), useValue: mockSucursalRepository },
      ],
    }).compile();

    service = module.get<AlmacenService>(AlmacenService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create guarda un almacen asociado a una sucursal', async () => {
    const dto = {
      nombre: 'Almacen Central',
      codigo: 'ALM-001',
      descripcion: 'Almacen principal',
      sucursalId: 1,
    };
    const almacen = { id: 1, ...dto, sucursal };
    mockSucursalRepository.findOne.mockResolvedValue(sucursal);
    mockAlmacenRepository.create.mockReturnValue(almacen);
    mockAlmacenRepository.save.mockResolvedValue(almacen);

    const result = await service.create(dto);

    expect(mockSucursalRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    expect(mockAlmacenRepository.create).toHaveBeenCalledWith({
      nombre: 'Almacen Central',
      codigo: 'ALM-001',
      descripcion: 'Almacen principal',
      sucursal,
    });
    expect(result).toEqual(almacen);
  });

  it('create lanza BadRequestException si la sucursal no existe', async () => {
    mockSucursalRepository.findOne.mockResolvedValue(null);

    await expect(
      service.create({ nombre: 'Almacen', sucursalId: 99 })
    ).rejects.toThrow(BadRequestException);
  });

  it('findAll retorna todos los almacenes con su sucursal', async () => {
    const almacenes = [{ id: 1, nombre: 'Almacen Central', sucursal }];
    mockAlmacenRepository.find.mockResolvedValue(almacenes);

    const result = await service.findAll();

    expect(mockAlmacenRepository.find).toHaveBeenCalledWith({
      where: {},
      relations: { sucursal: true },
    });
    expect(result).toEqual(almacenes);
  });

  it('findAll filtra por sucursalId', async () => {
    const almacenes = [{ id: 1, nombre: 'Almacen Central', sucursal }];
    mockAlmacenRepository.find.mockResolvedValue(almacenes);

    const result = await service.findAll(1);

    expect(mockAlmacenRepository.find).toHaveBeenCalledWith({
      where: { sucursal: { id: 1 } },
      relations: { sucursal: true },
    });
    expect(result).toEqual(almacenes);
  });

  it('findAll lanza BadRequestException si sucursalId no es un número', async () => {
    await expect(service.findAll(NaN)).rejects.toThrow(BadRequestException);
    expect(mockAlmacenRepository.find).not.toHaveBeenCalled();
  });

  it('findOne retorna el almacen con su sucursal', async () => {
    const almacen = { id: 1, nombre: 'Almacen Central', sucursal };
    mockAlmacenRepository.findOne.mockResolvedValue(almacen);

    expect(await service.findOne(1)).toEqual(almacen);
    expect(mockAlmacenRepository.findOne).toHaveBeenCalledWith({
      where: { id: 1 },
      relations: { sucursal: true },
    });
  });

  it('findOne lanza NotFoundException si no existe', async () => {
    mockAlmacenRepository.findOne.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('update modifica datos y sucursal', async () => {
    const almacen = { id: 1, nombre: 'Almacen Central', sucursal: { ...sucursal } };
    const nuevaSucursal = { id: 2, nombre: 'Sucursal Sur' };
    mockAlmacenRepository.findOne.mockResolvedValue(almacen);
    mockSucursalRepository.findOne.mockResolvedValue(nuevaSucursal);
    mockAlmacenRepository.save.mockImplementation(async (value) => value);

    const result = await service.update(1, { nombre: 'Almacen Modificado', sucursalId: 2 });

    expect(result.nombre).toBe('Almacen Modificado');
    expect(result.sucursal).toEqual(nuevaSucursal);
    expect(mockAlmacenRepository.save).toHaveBeenCalled();
  });

  it('update lanza BadRequestException si la nueva sucursal no existe', async () => {
    mockAlmacenRepository.findOne.mockResolvedValue({ id: 1, sucursal });
    mockSucursalRepository.findOne.mockResolvedValue(null);

    await expect(service.update(1, { sucursalId: 99 })).rejects.toThrow(BadRequestException);
    expect(mockAlmacenRepository.save).not.toHaveBeenCalled();
  });

  it('remove elimina el almacen y retorna un mensaje', async () => {
    const almacen = { id: 1, nombre: 'Almacen Central', sucursal };
    mockAlmacenRepository.findOne.mockResolvedValue(almacen);
    mockAlmacenRepository.remove.mockResolvedValue(almacen);

    const result = await service.remove(1);

    expect(mockAlmacenRepository.remove).toHaveBeenCalledWith(almacen);
    expect(result).toEqual({ message: 'Almacen eliminado correctamente' });
  });
});
