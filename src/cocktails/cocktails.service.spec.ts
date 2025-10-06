import { DatabaseService } from "src/database/database.service";

import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";

import { CocktailsService } from "./cocktails.service";

describe("CocktailsService", () => {
  let service: CocktailsService;
  const mockCocktailsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CocktailsService, DatabaseService],
    })
      .overrideProvider(CocktailsService)
      .useValue(mockCocktailsService)
      .compile();

    service = module.get<CocktailsService>(CocktailsService);
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
