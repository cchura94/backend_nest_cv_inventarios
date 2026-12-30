import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { AlmacenController } from './almacen.controller.js';
import { AlmacenService } from './almacen.service.js';
import { AuthGuard } from '../../../auth/auth.guard.js';

describe('AlmacenController', () => {
  let controller: AlmacenController;

  const mockAlmacenService = {
    create: vi.fn(),
    findAll: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AlmacenController],
      providers: [{ provide: AlmacenService, useValue: mockAlmacenService }],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<AlmacenController>(AlmacenController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('delega las operaciones al servicio', async () => {
    const dto = {
      nombre: 'Almacen Central',
      codigo: 'ALM-001',
      descripcion: 'Almacen principal',
      sucursalId: 1,
    };

    await controller.create(dto);
    await controller.findAll();
    await controller.findAll('1');
    await controller.findOne('1');
    await controller.update('1', { nombre: 'Almacen Modificado' });
    await controller.remove('1');

    expect(mockAlmacenService.create).toHaveBeenCalledWith(dto);
    expect(mockAlmacenService.findAll).toHaveBeenNthCalledWith(1, undefined);
    expect(mockAlmacenService.findAll).toHaveBeenNthCalledWith(2, 1);
    expect(mockAlmacenService.findOne).toHaveBeenCalledWith(1);
    expect(mockAlmacenService.update).toHaveBeenCalledWith(1, { nombre: 'Almacen Modificado' });
    expect(mockAlmacenService.remove).toHaveBeenCalledWith(1);
  });
});
