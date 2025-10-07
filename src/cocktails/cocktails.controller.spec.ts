import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { CocktailsController } from "./cocktails.controller";
import { CocktailsService } from "./cocktails.service";
import type { FilterCocktailDto } from "./dto/filter-cocktail.dto";
import type { UpdateAmountDto } from "./dto/update-amount.dto";
import type { UpdateCocktailIngredientsDto } from "./dto/update-coctail-ingredients.dto";

describe("CocktailsController", () => {
  let controller: CocktailsController;
  const mockCocktailsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
    addManyIngredients: jest.fn(),
    addIngredient: jest.fn(),
    removeIngredient: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CocktailsController],
      providers: [CocktailsService],
    })
      .overrideProvider(CocktailsService)
      .useValue(mockCocktailsService)
      .compile();

    controller = module.get<CocktailsController>(CocktailsController);
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("should create a cocktail", async () => {
    const cocktailData = {
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      ingredients: [
        { id: 1, amount: "50ml" },
        { id: 2, amount: "30ml" },
      ],
    };

    const createdCocktail = {
      id: 1,
      name: cocktailData.name,
      category: cocktailData.category,
      instructions: cocktailData.instructions,
      imageUrl: cocktailData.imageUrl,
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: true,
    };
    mockCocktailsService.create.mockResolvedValue(createdCocktail);

    const result = await controller.create(cocktailData);
    expect(result).toEqual(createdCocktail);
    expect(mockCocktailsService.create).toHaveBeenCalledWith(cocktailData);
  });
  it("should retrieve all cocktails", async () => {
    const cocktails = [
      {
        id: 1,
        name: "Mojito",
        category: "Cocktail",
        instructions: "Mix ingredients",
        imageUrl: "http://example.com/mojito.jpg",
        createdAt: new Date(),
        updatedAt: new Date(),
        alcoholic: true,
      },
      {
        id: 2,
        name: "Lemonade",
        category: "Soft Drink",
        instructions: "Mix lemon juice with water and sugar",
        imageUrl: "http://example.com/lemonade.jpg",
        createdAt: new Date(),
        updatedAt: new Date(),
        alcoholic: false,
      },
    ];
    mockCocktailsService.findAll.mockResolvedValue(cocktails);

    const result = await controller.findAll({} as FilterCocktailDto);
    expect(result).toEqual(cocktails);
    expect(mockCocktailsService.findAll).toHaveBeenCalledWith(
      {} as FilterCocktailDto,
    );
  });

  it("should retrieve a cocktail by id", async () => {
    const cocktailId = 1;
    const cocktail = {
      id: cocktailId,
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: true,
    };
    mockCocktailsService.findOne.mockResolvedValue(cocktail);

    const result = await controller.findOne(cocktailId);
    expect(result).toEqual(cocktail);
    expect(mockCocktailsService.findOne).toHaveBeenCalledWith(cocktailId);
  });

  it("should update a cocktail", async () => {
    const cocktailId = 1;
    const updateData = {
      name: "Updated Mojito",
      instructions: "Updated instructions",
    };
    const updatedCocktail = {
      id: cocktailId,
      name: updateData.name,
      category: "Cocktail",
      instructions: updateData.instructions,
      imageUrl: "http://example.com/mojito.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: true,
    };
    mockCocktailsService.update.mockResolvedValue(updatedCocktail);

    const result = await controller.update(cocktailId, updateData);
    expect(result).toEqual(updatedCocktail);
    expect(mockCocktailsService.update).toHaveBeenCalledWith(
      cocktailId,
      updateData,
    );
  });

  it("should delete a cocktail", async () => {
    const cocktailId = 1;
    const deletedCocktail = {
      id: cocktailId,
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: true,
    };
    mockCocktailsService.remove.mockResolvedValue(deletedCocktail);

    const result = await controller.remove(cocktailId);
    expect(result).toEqual(deletedCocktail);
    expect(mockCocktailsService.remove).toHaveBeenCalledWith(cocktailId);
  });

  it("should add multiple ingredients to a cocktail", async () => {
    const cocktailId = 1;
    const ingredientsData: UpdateCocktailIngredientsDto = {
      ingredients: [
        { id: 1, amount: "50ml" },
        { id: 2, amount: "30ml" },
      ],
    };
    const updatedCocktail = {
      id: cocktailId,
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: true,
    };
    mockCocktailsService.addManyIngredients.mockResolvedValue(updatedCocktail);

    const result = await controller.addManyIngredients(
      cocktailId,
      ingredientsData,
    );
    expect(result).toEqual(updatedCocktail);
    expect(mockCocktailsService.addManyIngredients).toHaveBeenCalledWith(
      cocktailId,
      ingredientsData.ingredients,
    );
  });

  it("should add an ingredient to a cocktail", async () => {
    const cocktailId = 1;
    const ingredientId = 2;
    const amountData: UpdateAmountDto = { amount: "30ml" };
    const updatedCocktail = {
      id: cocktailId,
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: true,
    };
    mockCocktailsService.addIngredient.mockResolvedValue(updatedCocktail);

    const result = await controller.addIngredient(
      cocktailId,
      ingredientId,
      amountData,
    );
    expect(result).toEqual(updatedCocktail);
    expect(mockCocktailsService.addIngredient).toHaveBeenCalledWith(
      cocktailId,
      ingredientId,
      amountData.amount,
    );
  });

  it("should remove an ingredient from a cocktail", async () => {
    const cocktailId = 1;
    const ingredientId = 2;
    const updatedCocktail = {
      id: cocktailId,
      name: "Mojito",
      category: "Cocktail",
      instructions: "Mix ingredients",
      imageUrl: "http://example.com/mojito.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: true,
    };
    mockCocktailsService.removeIngredient.mockResolvedValue(updatedCocktail);

    const result = await controller.removeIngredient(cocktailId, ingredientId);
    expect(result).toEqual(updatedCocktail);
    expect(mockCocktailsService.removeIngredient).toHaveBeenCalledWith(
      cocktailId,
      ingredientId,
    );
  });
});
