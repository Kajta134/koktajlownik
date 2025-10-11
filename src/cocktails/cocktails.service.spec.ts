import type { Cocktail } from "@prisma/client";
import { DatabaseService } from "src/database/database.service";

import { ConflictException } from "@nestjs/common";
import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { CocktailsService } from "./cocktails.service";
import type { CreateCocktailDto } from "./dto/create-cocktail.dto";
import type { FilterCocktailDto } from "./dto/filter-cocktail.dto";
import type { ResponseCocktailDto } from "./dto/responce-cocktail.dto";

describe("CocktailsService", () => {
  let service: CocktailsService;

  const mockDatabaseService = {
    cocktail: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    ingredient: {
      findUnique: jest.fn(),
    },
    ingredientCocktail: {
      create: jest.fn(),
      findMany: jest.fn(),
      findFirst: jest.fn(),
      deleteMany: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CocktailsService, DatabaseService],
    })
      .overrideProvider(DatabaseService)
      .useValue(mockDatabaseService)
      .compile();

    service = module.get<CocktailsService>(CocktailsService);
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  it("should create a cocktail with ingredients", async () => {
    const dto = {
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      ingredients: [
        { id: 1, amount: "50ml" },
        { id: 2, amount: "30ml" },
      ],
    } as CreateCocktailDto;

    const createdCocktail = {
      id: 1,
      name: dto.name,
      category: dto.category,
      instructions: dto.instructions,
      imageUrl: dto.imageUrl,
      alcoholic: false,
    };

    mockDatabaseService.cocktail.findUnique.mockResolvedValue(null);
    mockDatabaseService.cocktail.create.mockResolvedValue(createdCocktail);
    mockDatabaseService.ingredient.findUnique.mockResolvedValue({
      id: 1,
      alcoholic: false,
    });
    mockDatabaseService.ingredientCocktail.create.mockResolvedValue({});

    mockDatabaseService.$transaction.mockImplementation(
      (
        callback: (database: typeof mockDatabaseService) => unknown,
      ): unknown => {
        return callback(mockDatabaseService);
      },
    );

    mockDatabaseService.cocktail.update.mockResolvedValue(createdCocktail);
    mockDatabaseService.ingredientCocktail.findFirst.mockResolvedValue(null);
    const ingredients = [
      {
        id: 1,
        amount: "50ml",
        ingredient: {
          id: 1,
          name: "Rum",
          alcoholic: true,
          percentage: 40,
          imageUrl: "",
        },
      },
      {
        id: 2,
        amount: "30ml",
        ingredient: {
          id: 2,
          name: "Mint",
          alcoholic: false,
          percentage: 0,
          imageUrl: "",
        },
      },
    ];
    mockDatabaseService.ingredientCocktail.findMany.mockResolvedValue(
      ingredients,
    );

    const result = await service.create(dto);

    expect(mockDatabaseService.cocktail.findUnique).toHaveBeenCalledWith({
      where: { name: dto.name },
    });
    expect(mockDatabaseService.$transaction).toHaveBeenCalled();
    expect(mockDatabaseService.cocktail.update).toHaveBeenCalledWith({
      where: { id: createdCocktail.id },
      data: { alcoholic: false },
    });
    expect(mockDatabaseService.ingredientCocktail.findFirst).toHaveBeenCalled();
    expect(mockDatabaseService.cocktail.create).toHaveBeenCalled();
    expect(mockDatabaseService.ingredientCocktail.create).toHaveBeenCalledTimes(
      dto.ingredients.length,
    );

    expect(result).toEqual({
      id: createdCocktail.id,
      name: createdCocktail.name,
      category: createdCocktail.category,
      instructions: createdCocktail.instructions,
      imageUrl: createdCocktail.imageUrl,
      alcoholic: createdCocktail.alcoholic,
      ingredients: ingredients.map((ing) => ({
        id: ing.ingredient.id,
        name: ing.ingredient.name,
        amount: ing.amount,
        alcoholic: ing.ingredient.alcoholic,
        percentage: ing.ingredient.percentage,
        imageUrl: ing.ingredient.imageUrl,
      })),
    } as ResponseCocktailDto);
  });

  it("should call findAll method", async () => {
    const dto = {
      data: [
        {
          id: 1,
          name: "Mojito",
          category: "Cocktail",
          instructions: "Mix ingredients",
          imageUrl: "http://example.com/mojito.jpg",
          ingredients: [
            { id: 1, amount: "50ml" },
            { id: 2, amount: "30ml" },
          ],
          alcoholic: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        } as Cocktail,
        {
          id: 2,
          name: "Martini",
          category: "Cocktail",
          instructions: "Shake ingredients",
          imageUrl: "http://example.com/martini.jpg",
          ingredients: [
            { id: 3, amount: "60ml" },
            { id: 4, amount: "15ml" },
          ],
          alcoholic: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        } as Cocktail,
      ],
    };
    mockDatabaseService.cocktail.findMany.mockResolvedValue(dto.data);

    const query = {
      where: {
        category: "Cocktail",
      },
    } as FilterCocktailDto;
    const result = await service.findAll(query);

    expect(result).toEqual(dto.data);
    expect(mockDatabaseService.cocktail.findMany).toHaveBeenCalled();
  });

  it("should not create a cocktail if it already exists", async () => {
    const dto = {
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      ingredients: [
        { id: 1, amount: "50ml" },
        { id: 2, amount: "30ml" },
      ],
    } as CreateCocktailDto;

    const existingCocktail = {
      id: 1,
      name: dto.name,
      category: dto.category,
      instructions: dto.instructions,
      imageUrl: dto.imageUrl,
      alcoholic: false,
    };

    mockDatabaseService.cocktail.findUnique.mockResolvedValue(existingCocktail);

    await expect(service.create(dto)).rejects.toThrow(
      new ConflictException(`Cocktail with this name already exists`),
    );

    expect(mockDatabaseService.cocktail.findUnique).toHaveBeenCalledWith({
      where: { name: dto.name },
    });
    expect(mockDatabaseService.cocktail.create).not.toHaveBeenCalled();
  });

  it("should return cocktail by id", async () => {
    const cocktailId = 1;
    const cocktail = {
      id: cocktailId,
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      alcoholic: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      IngredientCocktail: [
        { ingredientId: 1, amount: "50ml" },
        { ingredientId: 2, amount: "30ml" },
      ],
    } as Cocktail;

    mockDatabaseService.ingredientCocktail.findMany.mockResolvedValue([
      {
        ingredient: { id: 1, name: "Rum" },
        amount: "50ml",
      },
      {
        ingredient: { id: 2, name: "Mint" },
        amount: "30ml",
      },
    ]);
    mockDatabaseService.cocktail.findUnique.mockResolvedValue(cocktail);

    const result = await service.findOne(cocktailId);

    expect(result.id).toEqual(cocktailId);
    expect(result.name).toEqual(cocktail.name);
    expect(result.category).toEqual(cocktail.category);
    expect(result.instructions).toEqual(cocktail.instructions);
    expect(result.imageUrl).toEqual(cocktail.imageUrl);
    expect(result.alcoholic).toEqual(cocktail.alcoholic);
    expect(mockDatabaseService.cocktail.findUnique).toHaveBeenCalledWith({
      where: { id: cocktailId },
    });
  });

  it("should update a cocktail", async () => {
    const cocktailId = 1;
    const updateData = {
      name: "Updated Mojito",
      category: "Updated Category",
      instructions: "Updated instructions",
      imageUrl: "http://example.com/updated-mojito.jpg",
    } as Partial<CreateCocktailDto>;

    const updatedCocktail = {
      id: cocktailId,
      ...updateData,
      alcoholic: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Cocktail;

    mockDatabaseService.cocktail.update.mockResolvedValue(updatedCocktail);

    const result = await service.update(cocktailId, updateData);

    expect(result).toEqual(updatedCocktail);
    expect(mockDatabaseService.cocktail.update).toHaveBeenCalledWith({
      where: { id: cocktailId },
      data: updateData,
    });
  });

  it("should delete a cocktail", async () => {
    const cocktailId = 1;
    const deletedCocktail = {
      id: cocktailId,
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      alcoholic: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Cocktail;

    mockDatabaseService.cocktail.delete.mockResolvedValue(deletedCocktail);

    const result = await service.remove(cocktailId);

    expect(result).toEqual(deletedCocktail);
    expect(mockDatabaseService.cocktail.delete).toHaveBeenCalledWith({
      where: { id: cocktailId },
    });
  });

  it("adds many ingredients to Cocktail", async () => {
    const cocktailId = 1;
    const ingredients = [
      { id: 1, amount: "50ml" },
      { id: 2, amount: "30ml" },
    ];

    mockDatabaseService.cocktail.findUnique.mockResolvedValue({
      id: cocktailId,
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      alcoholic: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    mockDatabaseService.ingredient.findUnique.mockResolvedValue({
      id: 1,
      name: "Rum",
      description: "A type of liquor",
      percentage: 40,
      imageUrl: "http://example.com/rum.jpg",
      alcoholic: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    mockDatabaseService.ingredientCocktail.create.mockResolvedValue({});

    mockDatabaseService.$transaction.mockImplementation(
      (
        callback: (database: typeof mockDatabaseService) => unknown,
      ): unknown => {
        return callback(mockDatabaseService);
      },
    );

    await service.addManyIngredients(cocktailId, ingredients);

    expect(mockDatabaseService.$transaction).toHaveBeenCalled();
    expect(
      mockDatabaseService.ingredientCocktail.deleteMany,
    ).toHaveBeenCalledWith({ where: { cocktailId } });
    expect(mockDatabaseService.ingredientCocktail.create).toHaveBeenCalledTimes(
      ingredients.length,
    );
  });
});
