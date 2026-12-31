
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Umoja Community API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('should return Hello World', () => {
    return request(app.getHttpServer())
      .get('/api')
      .expect(200)
      .expect('Hello World!');
  });

  it('should return an empty list initially', () => {
    return request(app.getHttpServer())
      .get('/api/communities')
      .expect(200)
      .expect([]);
  });

  it('should create a new community', () => {
    return request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Garissa Developers',
        description: 'A community for developers',
        type: 'Technology',
      })
      .expect(201)
      .expect((response) => {
        expect(response.body.id).toBeDefined();
        expect(response.body.name).toBe('Garissa Developers');
        expect(response.body.type).toBe('Technology');
        expect(response.body.createdAt).toBeDefined();
      });
  });

  it('should return all communities', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Garissa Developers',
        description: 'A community for developers',
        type: 'Technology',
      })
      .expect(201);

    return request(app.getHttpServer())
      .get('/api/communities')
      .expect(200)
      .expect((response) => {
        expect(response.body).toHaveLength(1);
        expect(response.body[0].name).toBe('Garissa Developers');
      });
  });

  it('should search communities by name', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Garissa Developers',
        description: 'A community for developers',
        type: 'Technology',
      })
      .expect(201);

    return request(app.getHttpServer())
      .get('/api/communities?search=Garissa')
      .expect(200)
      .expect((response) => {
        expect(response.body).toHaveLength(1);
        expect(response.body[0].name).toBe('Garissa Developers');
      });
  });

  it('should return a community by ID', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Garissa Developers',
        description: 'A community for developers',
        type: 'Technology',
      })
      .expect(201);

    return request(app.getHttpServer())
      .get(`/api/communities/${created.body.id}`)
      .expect(200)
      .expect((response) => {
        expect(response.body.id).toBe(created.body.id);
      });
  });

  it('should return 404 for an invalid community ID', () => {
    return request(app.getHttpServer())
      .get('/api/communities/invalid-id')
      .expect(404);
  });
});
