import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { CreateNotebookDto } from './dto/create-notebook.dto';
import { Notebook } from './entities/notebook.entity';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  // Mock del objeto Notebook
  const mockNotebook: Notebook = {
    id: 1,
    title: 'Título de prueba',
    content: 'Contenido de prueba',
  };

  // Mock del servicio
  const mockService = {
    findAll: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        {
          provide: NotebooksService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  it('El controlador debería estar definido', () => {
    expect(controller).toBeDefined();
  });

  // FindAll

  it('Debería retornar todos los notebooks', async () => {
    jest.spyOn(service, 'findAll').mockResolvedValue([mockNotebook]);

    const result = await controller.findAll();

    expect(result).toEqual([mockNotebook]);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('Debería lanzar un error si findAll falla', async () => {
    jest.spyOn(service, 'findAll').mockRejectedValueOnce(new Error());

    await expect(controller.findAll()).rejects.toThrow(
      'Error retrieving notebooks',
    );
  });

  // Create

  it('Debería crear un notebook', async () => {
    const dto: CreateNotebookDto = {
      title: 'Nuevo título',
      content: 'Nuevo contenido',
    };

    jest.spyOn(service, 'create').mockResolvedValue(mockNotebook);

    const result = await controller.create(dto);

    expect(result).toEqual(mockNotebook);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('Debería lanzar un error si create falla', async () => {
    jest.spyOn(service, 'create').mockRejectedValueOnce(new Error());

    const dto: CreateNotebookDto = {
      title: 'Título',
      content: 'Contenido',
    };

    await expect(controller.create(dto)).rejects.toThrow(
      'Error creating notebook',
    );
  });
});
