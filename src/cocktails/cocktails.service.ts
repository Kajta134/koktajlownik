import {
  Cocktail,
  Ingredient,
  IngredientCocktail,
  PrismaClient,
} from "@prisma/client";
import { DatabaseService } from "src/database/database.service";

import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { CreateCocktailDto } from "./dto/create-cocktail.dto";
import { FilterCocktailDto } from "./dto/filter-cocktail.dto";
import {
  IngredientResponseDTO,
  ResponseCocktailDto,
} from "./dto/responce-cocktail.dto";
import { UpdateCocktailDto } from "./dto/update-cocktail.dto";

@Injectable()
export class CocktailsService {
  constructor(private database: DatabaseService) {}

  async create(createCocktailDto: CreateCocktailDto) {
    if (
      (await this.database.cocktail.findUnique({
        where: { name: createCocktailDto.name },
      })) !== null
    ) {
      throw new ConflictException("Cocktail with this name already exists");
    }

    return this.database.$transaction(async (database: PrismaClient) => {
      const cocktail = await database.cocktail.create({
        data: {
          name: createCocktailDto.name,
          category: createCocktailDto.category,
          instructions: createCocktailDto.instructions,
          imageUrl: createCocktailDto.imageUrl,
          alcoholic: false,
        },
      });

      for (const ingredient of createCocktailDto.ingredients) {
        const foundIngredient: Ingredient | null =
          await database.ingredient.findUnique({
            where: { id: ingredient.id },
          });

        if (foundIngredient === null) {
          throw new NotFoundException(
            `Ingredient with id ${ingredient.id.toString()} not found`,
          );
        }
        await database.ingredientCocktail.create({
          data: {
            ingredientId: foundIngredient.id,
            cocktailId: cocktail.id,
            amount: ingredient.amount,
          },
        });
      }

      return await this.checkIfAlcoholic(database, cocktail.id);
    });
  }

  private async checkIfAlcoholic(
    database: PrismaClient,
    cocktailId: number,
  ): Promise<ResponseCocktailDto> {
    const updatedCocktail: Cocktail = await database.cocktail.update({
      where: { id: cocktailId },
      data: {
        alcoholic:
          (await database.ingredientCocktail.findFirst({
            where: {
              cocktailId,
              ingredient: { alcoholic: true },
            },
          })) !== null,
      },
    });

    return mapCocktailToResponseDTO(cocktailId, updatedCocktail, database);
  }

  async findAll(query: FilterCocktailDto) {
    return this.database.cocktail.findMany({
      where: {
        ...(query.id !== undefined && { id: query.id }),
        ...(query.name !== undefined && { name: { contains: query.name } }),
        ...(query.category !== undefined && { category: query.category }),
        ...(query.alcoholic !== undefined && { alcoholic: query.alcoholic }),
        ...(query.createdAt !== undefined && { createdAt: query.createdAt }),
        ...(query.updatedAt !== undefined && { updatedAt: query.updatedAt }),
      },
      orderBy: {
        [query.sortBy ?? "id"]: query.order ?? "asc",
      },
    });
  }

  async findOne(id: number): Promise<ResponseCocktailDto> {
    const cocktail: Cocktail | null = await this.database.cocktail.findUnique({
      where: { id },
    });
    if (cocktail === null) {
      throw new NotFoundException("Cocktail not found");
    }
    return await mapCocktailToResponseDTO(id, cocktail, this.database);
  }

  async update(id: number, updateCocktailDto: UpdateCocktailDto) {
    return this.database.cocktail.update({
      where: { id },
      data: {
        name: updateCocktailDto.name,
        category: updateCocktailDto.category,
        instructions: updateCocktailDto.instructions,
        imageUrl: updateCocktailDto.imageUrl,
      },
    });
  }

  async remove(id: number) {
    if (
      (await this.database.cocktail.findUnique({
        where: { id },
      })) === null
    ) {
      throw new NotFoundException("Cocktail not found");
    }
    return this.database.cocktail.delete({
      where: { id },
    });
  }

  async addManyIngredients(
    cocktailId: number,
    ingredients: { id: number; amount: string }[],
  ) {
    return this.database.$transaction(async (database: PrismaClient) => {
      const cocktail = await database.cocktail.findUnique({
        where: { id: cocktailId },
      });
      if (cocktail === null) {
        throw new NotFoundException("Cocktail not found");
      }

      await database.ingredientCocktail.deleteMany({
        where: { cocktailId },
      });

      for (const ingredient of ingredients) {
        await database.ingredient.findUnique({
          where: { id: ingredient.id },
        });

        await database.ingredientCocktail.create({
          data: {
            ingredientId: ingredient.id,
            cocktailId,
            amount: ingredient.amount,
          },
        });
      }
      return this.checkIfAlcoholic(database, cocktail.id);
    });
  }

  async addIngredient(
    cocktailId: number,
    ingredientId: number,
    amount: string,
  ) {
    const cocktail = await this.database.cocktail.findUnique({
      where: { id: cocktailId },
    });
    if (cocktail === null) {
      throw new NotFoundException("Cocktail not found");
    }

    await this.database.ingredient.findUnique({
      where: { id: ingredientId },
    });
    return this.database.$transaction(async (database: PrismaClient) => {
      await database.ingredientCocktail.create({
        data: {
          cocktailId,
          ingredientId,
          amount,
        },
      });
      return this.checkIfAlcoholic(database, cocktail.id);
    });
  }
  async removeIngredient(cocktailId: number, ingredientId: number) {
    const ingredientCocktail: IngredientCocktail | null =
      await this.database.ingredientCocktail.findUnique({
        where: {
          cocktailId_ingredientId: {
            cocktailId,
            ingredientId,
          },
        },
      });
    if (ingredientCocktail === null) {
      throw new NotFoundException("Ingredient in cocktail not found");
    }

    return this.database.$transaction(async (database: PrismaClient) => {
      const deleted = await database.ingredientCocktail.delete({
        where: {
          cocktailId_ingredientId: {
            cocktailId,
            ingredientId,
          },
        },
      });
      await this.checkIfAlcoholic(database, cocktailId);
      return deleted;
    });
  }
}
async function mapCocktailToResponseDTO(
  id: number,
  cocktail: Cocktail,
  database: PrismaClient,
): Promise<ResponseCocktailDto> {
  const ingredients = await database.ingredientCocktail.findMany({
    where: { cocktailId: id },
    include: { ingredient: true },
  });
  let mappedIngredients: IngredientResponseDTO[] = [];

  mappedIngredients = ingredients.map((ic) => ({
    id: ic.ingredient.id,
    name: ic.ingredient.name,
    amount: ic.amount,
    alcoholic: ic.ingredient.alcoholic,
    percentage: ic.ingredient.percentage,
    imageUrl: ic.ingredient.imageUrl,
  }));

  return {
    id: cocktail.id,
    name: cocktail.name,
    category: cocktail.category,
    instructions: cocktail.instructions,
    imageUrl: cocktail.imageUrl,
    alcoholic: cocktail.alcoholic,
    ingredients: mappedIngredients,
  };
}
