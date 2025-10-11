import type { Ingredient } from "@prisma/client";
import { DatabaseService } from "src/database/database.service";

import { ConflictException } from "@nestjs/common";
import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import type { CreateIngredientDto } from "./dto/create-ingredient.dto";
import { IngredientsService } from "./ingredients.service";

describe("IngredientsService", () => {
  let service: IngredientsService;

  const mockDatabaseService = {
    ingredient: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findFirst: jest.fn(),
    },
  };
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IngredientsService, DatabaseService],
    })
      .overrideProvider(DatabaseService)
      .useValue(mockDatabaseService)
      .compile();

    service = module.get<IngredientsService>(IngredientsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  it("should create an ingredient", async () => {
    const ingredientData: CreateIngredientDto = {
      name: "Sugar",
      description: "Sweet ingredient",
      percentage: 12.5,
      imageUrl: "http://example.com/sugar.png",
    };

    const createdIngredient = {
      name: ingredientData.name,
      description: ingredientData.description,
      percentage: ingredientData.percentage,
      imageUrl: ingredientData.imageUrl,
      id: 1,
      createdAt: new Date(),
      updatedAt: new Date(),

      alcoholic: (ingredientData.percentage ?? 0) > 0,
    };
    mockDatabaseService.ingredient.findUnique.mockResolvedValue(null);
    mockDatabaseService.ingredient.create.mockResolvedValue(createdIngredient);

    const result = await service.create(ingredientData);

    expect(result).toEqual(createdIngredient);

    expect(mockDatabaseService.ingredient.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        name: ingredientData.name,
        description: ingredientData.description,
        percentage: ingredientData.percentage,
        imageUrl: ingredientData.imageUrl,
        alcoholic: (ingredientData.percentage ?? 0) > 0,
      }) as Ingredient,
    });
  });

  it("should throw ConflictException when creating an ingredient with an existing name", async () => {
    const ingredientData: CreateIngredientDto = {
      name: "Sugar",
      description: "Sweet ingredient",
      percentage: 12.5,
      imageUrl: "http://example.com/sugar.png",
    };

    mockDatabaseService.ingredient.findUnique.mockResolvedValue({
      id: 1,
      name: ingredientData.name,
      description: ingredientData.description,
      percentage: ingredientData.percentage,
      imageUrl: ingredientData.imageUrl,
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: (ingredientData.percentage ?? 0) > 0,
    });

    await expect(service.create(ingredientData)).rejects.toThrow(
      ConflictException,
    );

    expect(mockDatabaseService.ingredient.findUnique).toHaveBeenCalledWith({
      where: { name: ingredientData.name },
    });
    expect(mockDatabaseService.ingredient.create).not.toHaveBeenCalled();
  });

  it("should find all ingredients with filters", async () => {
    const query = {
      alcoholic: true,
      sortBy: "name" as const,
      order: "desc" as const,
    };

    const foundIngredients = [
      {
        id: 1,
        name: "Sugar",
        description: "Sweet ingredient",
        percentage: 12.5,
        imageUrl: "http://example.com/sugar.png",
        createdAt: new Date(),
        updatedAt: new Date(),
        alcoholic: true,
      },
      {
        id: 2,
        name: "Brown Sugar",
        description: "Another sweet ingredient",
        percentage: 15,
        imageUrl: "http://example.com/brown_sugar.png",
        createdAt: new Date(),
        updatedAt: new Date(),
        alcoholic: true,
      },
    ];

    mockDatabaseService.ingredient.findMany.mockResolvedValue(foundIngredients);

    const result = await service.findAll(query);

    expect(result).toEqual(foundIngredients);
    expect(mockDatabaseService.ingredient.findMany).toHaveBeenCalledWith({
      where: {
        alcoholic: query.alcoholic,
      },
      orderBy: {
        [query.sortBy]: query.order,
      },
    });
  });

  it("should find an ingredient by id", async () => {
    const ingredientId = 1;
    const foundIngredient = {
      id: ingredientId,
      name: "Sugar",
      description: "Sweet ingredient",
      percentage: 12.5,
      imageUrl: "http://example.com/sugar.png",
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: true,
    };

    mockDatabaseService.ingredient.findUnique.mockResolvedValue(
      foundIngredient,
    );

    const result = await service.findOne(ingredientId);

    expect(result).toEqual(foundIngredient);
    expect(mockDatabaseService.ingredient.findUnique).toHaveBeenCalledWith({
      where: { id: ingredientId },
    });
  });

  it("should throw NotFoundException when ingredient not found by id", async () => {
    const ingredientId = 999;

    mockDatabaseService.ingredient.findUnique.mockResolvedValue(null);

    await expect(service.findOne(ingredientId)).rejects.toThrow(
      "Ingredient with id 999 not found",
    );

    expect(mockDatabaseService.ingredient.findUnique).toHaveBeenCalledWith({
      where: { id: ingredientId },
    });
  });
  it("should update an ingredient", async () => {
    const ingredientId = 1;
    const updateData = {
      description: "Updated description",
      percentage: 15,
    };

    const updatedIngredient = {
      id: ingredientId,
      name: "Sugar",
      description: updateData.description,
      percentage: updateData.percentage,
      imageUrl: "http://example.com/sugar.png",
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: true,
    };

    mockDatabaseService.ingredient.update.mockResolvedValue(updatedIngredient);
    mockDatabaseService.ingredient.findUnique.mockResolvedValue(
      updatedIngredient,
    );

    const result = await service.update(ingredientId, updateData);

    expect(result).toEqual(updatedIngredient);
    expect(mockDatabaseService.ingredient.update).toHaveBeenCalledWith({
      where: { id: ingredientId },
      data: expect.objectContaining({
        description: updateData.description,
        percentage: updateData.percentage,
      }) as {
        description: string;
        percentage: number;
      },
    });
  });

  it("should delete an ingredient", async () => {
    const ingredientId = 1;
    const deletedIngredient = {
      id: ingredientId,
      name: "Sugar",
      description: "Sweet ingredient",
      percentage: 12.5,
      imageUrl: "http://example.com/sugar.png",
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: true,
    };
    mockDatabaseService.ingredient.findUnique.mockResolvedValue(
      deletedIngredient,
    );

    mockDatabaseService.ingredient.delete.mockResolvedValue(deletedIngredient);

    const result = await service.remove(ingredientId);

    expect(result).toEqual(deletedIngredient);
    expect(mockDatabaseService.ingredient.delete).toHaveBeenCalledWith({
      where: { id: ingredientId },
    });
  });
});
