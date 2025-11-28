import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Notebooks E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule], // BD configurada en app.module.ts
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/POST notebooks — debería crear un notebook en la BD', async () => {
    return request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'Título E2E', content: 'Contenido E2E' })
      .expect(201);
  });

  it('/GET notebooks — debería devolver la lista de notebooks desde MySQL', async () => {
    return request(app.getHttpServer())
      .get('/notebooks')
      .expect(200)
      .expect((res) => {
        expect(res.body.length).toBeGreaterThan(0);
      });
  });
});
