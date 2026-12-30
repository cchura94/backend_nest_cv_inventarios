import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { SucursalController } from './sucursal.controller.js';
import { SucursalService } from './sucursal.service.js';
import { AuthGuard } from '../../../auth/auth.guard.js';

describe('SucursalController', () => {
  let controller: SucursalController;

  const mockSucursalService = {
    create: vi.fn(),
    findAll: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [SucursalController],
      providers: [{ provide: SucursalService, useValue: mockSucursalService }],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<SucursalController>(SucursalController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('delega las operaciones al servicio', async () => {
    const dto = {
      nombre: 'Sucursal Central',
      direccion: 'Av. Principal 123',
      telefono: '999888777',
      ciudad: 'Lima',
    };

    await controller.create(dto);
    await controller.findAll();
    await controller.findOne('1');
    await controller.update('1', { ciudad: 'Arequipa' });
    await controller.remove('1');

    expect(mockSucursalService.create).toHaveBeenCalledWith(dto);
    expect(mockSucursalService.findAll).toHaveBeenCalled();
    expect(mockSucursalService.findOne).toHaveBeenCalledWith(1);
    expect(mockSucursalService.update).toHaveBeenCalledWith(1, { ciudad: 'Arequipa' });
    expect(mockSucursalService.remove).toHaveBeenCalledWith(1);
  });
});
