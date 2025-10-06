import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { IngredientsController } from "./ingredients.controller";
import { IngredientsService } from "./ingredients.service";

describe("IngredientsController", () => {
  let controller: IngredientsController;
  const mockIngredientsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IngredientsController],
      providers: [IngredientsService],
    })
      .overrideProvider(IngredientsService)
      .useValue(mockIngredientsService)
      .compile();

    controller = module.get<IngredientsController>(IngredientsController);
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("should create an ingredient", async () => {
    const ingredientData = {
      name: "Sugar",
      description: "Sweet ingredient",
      percentage: 12.5,
      imageUrl: "http://example.com/sugar.png",
    };

    const createdIngredient = {
      ...ingredientData,
      id: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      alcoholic: ingredientData.percentage > 0,
    };
    mockIngredientsService.create.mockResolvedValue(createdIngredient);

    const result = await controller.create(ingredientData);
    expect(result).toEqual(createdIngredient);
    expect(mockIngredientsService.create).toHaveBeenCalledWith(ingredientData);
  });

  it("should retrieve all ingredients", async () => {
    const ingredients = [
      {
        id: 1,
        name: "Sugar",
        description: "Sweet ingredient",
        percentage: 12.5,
        imageUrl: "http://example.com/sugar.png",
        alcoholic: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        name: "Salt",
        description: "Salty ingredient",
        percentage: 0,
        imageUrl: "http://example.com/salt.png",
        alcoholic: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockIngredientsService.findAll.mockResolvedValue(ingredients);

    const result = await controller.findAll({});
    expect(result).toEqual(ingredients);
    expect(mockIngredientsService.findAll).toHaveBeenCalledWith({});
  });

  it("should retrieve an ingredient by id", async () => {
    const ingredient = {
      id: 1,
      name: "Sugar",
      description: "Sweet ingredient",
      percentage: 12.5,
      imageUrl: "http://example.com/sugar.png",
      alcoholic: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockIngredientsService.findOne.mockResolvedValue(ingredient);

    const result = await controller.findOne(1);
    expect(result).toEqual(ingredient);
    expect(mockIngredientsService.findOne).toHaveBeenCalledWith(1);
  });

  it("should update an ingredient", async () => {
    const updateData = {
      name: "Brown Sugar",
      description: "Sweet brown ingredient",
      percentage: 15,
      imageUrl: "http://example.com/brown-sugar.png",
    };

    const updatedIngredient = {
      ...updateData,
      id: 1,
      alcoholic: updateData.percentage > 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockIngredientsService.update.mockResolvedValue(updatedIngredient);

    const result = await controller.update(1, updateData);
    expect(result).toEqual(updatedIngredient);
    expect(mockIngredientsService.update).toHaveBeenCalledWith(1, updateData);
  });

  it("should delete an ingredient", async () => {
    mockIngredientsService.remove.mockResolvedValue(1);

    const result = await controller.remove(1);
    expect(result).toEqual(1);
    expect(mockIngredientsService.remove).toHaveBeenCalledWith(1);
  });
});
