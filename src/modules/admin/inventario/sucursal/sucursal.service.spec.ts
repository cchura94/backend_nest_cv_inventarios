import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { vi } from 'vitest';
import { SucursalService } from './sucursal.service.js';
import { Sucursal } from './entities/sucursal.entity.js';

describe('SucursalService', () => {
  let service: SucursalService;

  const mockRepository = {
    create: vi.fn(),
    save: vi.fn(),
    find: vi.fn(),
    findOne: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SucursalService,
        { provide: getRepositoryToken(Sucursal), useValue: mockRepository },
      ],
    }).compile();

    service = module.get<SucursalService>(SucursalService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create guarda una sucursal', async () => {
    const dto = {
      nombre: 'Sucursal Central',
      direccion: 'Av. Principal 123',
      telefono: '999888777',
      ciudad: 'Lima',
    };
    const sucursal = { id: 1, ...dto };
    mockRepository.create.mockReturnValue(sucursal);
    mockRepository.save.mockResolvedValue(sucursal);

    const result = await service.create(dto);

    expect(mockRepository.create).toHaveBeenCalledWith(dto);
    expect(mockRepository.save).toHaveBeenCalledWith(sucursal);
    expect(result).toEqual(sucursal);
  });

  it('findAll retorna las sucursales', async () => {
    const sucursales = [{ id: 1, nombre: 'Sucursal Central' }];
    mockRepository.find.mockResolvedValue(sucursales);

    expect(await service.findAll()).toEqual(sucursales);
  });

  it('findOne retorna la sucursal encontrada', async () => {
    const sucursal = { id: 1, nombre: 'Sucursal Central' };
    mockRepository.findOne.mockResolvedValue(sucursal);

    expect(await service.findOne(1)).toEqual(sucursal);
    expect(mockRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
  });

  it('findOne lanza NotFoundException si no existe', async () => {
    mockRepository.findOne.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('update modifica y guarda la sucursal', async () => {
    const sucursal = { id: 1, nombre: 'Sucursal Central', ciudad: 'Lima' };
    mockRepository.findOne.mockResolvedValue({ ...sucursal });
    mockRepository.save.mockImplementation(async (value) => value);

    const result = await service.update(1, { ciudad: 'Arequipa' });

    expect(result).toEqual({ ...sucursal, ciudad: 'Arequipa' });
    expect(mockRepository.save).toHaveBeenCalled();
  });

  it('remove elimina la sucursal y retorna un mensaje', async () => {
    const sucursal = { id: 1, nombre: 'Sucursal Central' };
    mockRepository.findOne.mockResolvedValue(sucursal);
    mockRepository.remove.mockResolvedValue(sucursal);

    const result = await service.remove(1);

    expect(mockRepository.remove).toHaveBeenCalledWith(sucursal);
    expect(result).toEqual({ message: 'Sucursal eliminada correctamente' });
  });
});
