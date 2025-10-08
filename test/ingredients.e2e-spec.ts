import type { Ingredient } from "@prisma/client";
import { AppModule } from "src/app.module";
import type { CreateIngredientDto } from "src/ingredients/dto/create-ingredient.dto";
import type { FilterIngredientDto } from "src/ingredients/dto/filter-ingredient.dto";
import request from "supertest";
import type { App } from "supertest/types";

import type { INestApplication } from "@nestjs/common";
import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { seedDatabase } from "./seed.test-database";

describe("Ingredients e2e tests", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  beforeEach(async () => {
    await seedDatabase();
  });

  afterAll(async () => {
    await app.close();
  });

  it("should create an ingredient", async () => {
    const newIngredient: CreateIngredientDto = {
      name: "test",
      description: "test",
      percentage: 10,
      imageUrl: "http://example.com/tomato.jpg",
    };
    const result = await request(app.getHttpServer() as App)
      .post("/ingredients")
      .send(newIngredient)
      .expect(201);

    expect(result.body).toMatchObject({
      id: expect.any(Number) as number,
      alcoholic: (newIngredient.percentage ?? 0) > 0,
      name: newIngredient.name,
      description: newIngredient.description,
      percentage: newIngredient.percentage,
      imageUrl: newIngredient.imageUrl,
    } as Ingredient);
  });

  it("should return an array of ingredients", async () => {
    const result = await request(app.getHttpServer() as App)
      .get("/ingredients")
      .query({ orderBy: "createdAt" } as FilterIngredientDto)
      .expect(200);

    expect(result.body).toEqual(
      expect.arrayContaining([expect.any(Object) as Ingredient]),
    );
  });

  it("should return an ingredient by ID", async () => {
    const ingredient = await request(app.getHttpServer() as App)
      .get("/ingredients/1")
      .expect(200);

    expect((ingredient.body as Ingredient).id).toBe(1);
  });
  it("should update an ingredient", async () => {
    const updatedIngredient = await request(app.getHttpServer() as App)
      .patch("/ingredients/1")
      .send({ name: "Updated Name" } as Partial<CreateIngredientDto>)
      .expect(200);
    expect((updatedIngredient.body as Ingredient).name).toBe("Updated Name");
  });
  it("should delete an ingredient", async () => {
    await request(app.getHttpServer() as App)
      .delete("/ingredients/1")
      .expect(204);
    await request(app.getHttpServer() as App)
      .get("/ingredients/1")
      .expect(404);
  });
});
