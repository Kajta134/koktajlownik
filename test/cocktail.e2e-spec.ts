import type { Cocktail } from "generated/prisma/wasm";
import { AppModule } from "src/app.module";
import type { CreateCocktailDto } from "src/cocktails/dto/create-cocktail.dto";
import type { FilterCocktailDto } from "src/cocktails/dto/filter-cocktail.dto";
import type { ResponseCocktailDto } from "src/cocktails/dto/responce-cocktail.dto";
import type { UpdateAmountDto } from "src/cocktails/dto/update-amount.dto";
import request from "supertest";
import type { App } from "supertest/types";

import { ValidationPipe } from "@nestjs/common";
import type { INestApplication } from "@nestjs/common";
import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { seedDatabase } from "./seed.test-database";

describe("Cocktails e2e tests", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
        forbidUnknownValues: true,
      }),
    );

    await app.init();
  });

  beforeEach(async () => {
    await seedDatabase();
  });

  afterAll(async () => {
    await app.close();
  });

  it("should return an array of cocktails", async () => {
    const result = await request(app.getHttpServer() as App)
      .get("/cocktails")
      .query({ id: 1 } as FilterCocktailDto)
      .expect(200);
    expect(result.body).toBeInstanceOf(Array);

    expect((result.body as Cocktail[])[0]).toMatchObject({
      id: 1,
    } as Cocktail);
    expect((result.body as Cocktail[])[0]).toMatchObject({
      name: "Screwdriver",
    } as Cocktail);
  });

  it("should return a single cocktail", async () => {
    const result = await request(app.getHttpServer() as App)
      .get("/cocktails/1")
      .expect(200);
    expect(result.body).toMatchObject({ id: 1 } as Cocktail);
    expect(result.body).toMatchObject({ name: "Screwdriver" } as Cocktail);
  });

  it("should create a cocktail", async () => {
    const newCocktail: CreateCocktailDto = {
      name: "Test Cocktail",
      category: "Test Category",
      instructions: "Mix ingredients and serve.",
      imageUrl: "http://example.com/cocktail.jpg",
      ingredients: [
        { id: 1, amount: "50ml" },
        { id: 2, amount: "100ml" },
      ],
    };
    const result = await request(app.getHttpServer() as App)
      .post("/cocktails")
      .send(newCocktail)
      .expect(201);

    expect(result.body).toMatchObject({
      id: expect.any(Number) as number,
      name: newCocktail.name,
      category: newCocktail.category,
      instructions: newCocktail.instructions,
      imageUrl: newCocktail.imageUrl,
      alcoholic: true,
    });
  });

  it("should delete a cocktail", async () => {
    await request(app.getHttpServer() as App)
      .delete("/cocktails/1")
      .expect(204);
    await request(app.getHttpServer() as App)
      .get("/cocktails/1")
      .expect(404);
  });

  it("should update a cocktail", async () => {
    const updatedCocktail = await request(app.getHttpServer() as App)
      .patch("/cocktails/1")
      .send({ name: "Updated Name" } as Partial<CreateCocktailDto>)
      .expect(200);
    expect((updatedCocktail.body as Cocktail).name).toBe("Updated Name");
  });

  it("should add many ingredients to a cocktail", async () => {
    await request(app.getHttpServer() as App)
      .post("/cocktails/1/ingredients")
      .send({ ingredients: [{ id: 2, amount: "60ml" }] })
      .expect(201);

    const cocktail = await request(app.getHttpServer() as App)
      .get("/cocktails/1")
      .expect(200);
    expect((cocktail.body as ResponseCocktailDto).ingredients).toHaveLength(1);
    expect((cocktail.body as ResponseCocktailDto).ingredients[0]).toMatchObject(
      {
        id: 2,
        name: "Orange Juice",
      },
    );
    expect((cocktail.body as ResponseCocktailDto).alcoholic).toBe(false);
  });

  it("should add one ingredient to a cocktail", async () => {
    await request(app.getHttpServer() as App)
      .delete("/cocktails/1/ingredients/1")
      .expect(204);

    await request(app.getHttpServer() as App)
      .post("/cocktails/1/ingredients/1")
      .send({ amount: "60ml" } as UpdateAmountDto)
      .expect(201);

    const cocktail = await request(app.getHttpServer() as App)
      .get("/cocktails/1")
      .expect(200);
    expect((cocktail.body as ResponseCocktailDto).ingredients).toHaveLength(2);
  });

  it("should remove an ingredient from a cocktail", async () => {
    await request(app.getHttpServer() as App)
      .delete("/cocktails/1/ingredients/1")
      .expect(204);
    const cocktail = await request(app.getHttpServer() as App)
      .get("/cocktails/1")
      .expect(200);
    expect((cocktail.body as ResponseCocktailDto).ingredients).toHaveLength(1);
    expect((cocktail.body as ResponseCocktailDto).ingredients[0]).toMatchObject(
      {
        id: 2,
        name: "Orange Juice",
      },
    );
    expect((cocktail.body as ResponseCocktailDto).alcoholic).toBe(false);
  });
});
