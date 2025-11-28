import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';

describe('Notebooks Integration', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  // Mock (sin BD real)
  const mockRepo = {
    find: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        NotebooksService,
        { provide: 'NotebookRepository', useValue: mockRepo },
      ],
    })
      .overrideProvider(NotebooksService)
      .useValue(new NotebooksService(mockRepo as any))
      .compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  it('Debería obtener todos los notebooks (integración)', async () => {
    const mockNotebook: Notebook = {
      id: 1,
      title: 'Test',
      content: 'Contenido test',
    };

    mockRepo.find.mockResolvedValue([mockNotebook]);

    const result = await controller.findAll();

    expect(result).toEqual([mockNotebook]);
  });

  it('Debería crear un notebook (integración)', async () => {
    const dto = { title: 'Nuevo', content: 'Contenido' };

    const saved: Notebook = { id: 1, ...dto };

    mockRepo.create.mockReturnValue(saved);
    mockRepo.save.mockResolvedValue(saved);

    const result = await controller.create(dto);

    expect(result).toEqual(saved);
  });
});
