import { NotebooksService } from './notebooks.service';
import { CreateNotebookDto } from './dto/create-notebook.dto';

// Mock
const mockRepo = {
  find: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
};

describe('NotebooksService', () => {
  let service: NotebooksService;

  beforeEach(() => {
    service = new NotebooksService(mockRepo as any);
  });

  it('El servicio debería estar definido', () => {
    expect(service).toBeDefined();
  });

  //FindAll

  it('Debería retornar todos los notebooks', async () => {
    mockRepo.find.mockResolvedValue([{ id: 1, title: 'A', content: 'B' }]);

    const result = await service.findAll();

    expect(result.length).toBe(1);
    expect(result[0]).toHaveProperty('title', 'A');
  });

  // Create

  it('Debería crear un notebook', async () => {
    const dto: CreateNotebookDto = {
      title: 'Título test',
      content: 'Contenido test',
    };

    const created = { id: 1, ...dto };

    mockRepo.create.mockReturnValue(created);
    mockRepo.save.mockResolvedValue(created);

    const result = await service.create(dto);

    expect(result).toEqual(created);
    expect(mockRepo.create).toHaveBeenCalledWith(dto);
    expect(mockRepo.save).toHaveBeenCalledWith(created);
  });
});
