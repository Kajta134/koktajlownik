import { Ingredient } from "@prisma/client";
import { DatabaseService } from "src/database/database.service";

import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { CreateIngredientDto } from "./dto/create-ingredient.dto";
import { FilterIngredientDto } from "./dto/filter-ingredient.dto";
import { UpdateIngredientDto } from "./dto/update-ingredient.dto";

@Injectable()
export class IngredientsService {
  constructor(private database: DatabaseService) {}

  async create(createIngredientDto: CreateIngredientDto): Promise<Ingredient> {
    const ingredient = await this.database.ingredient.findUnique({
      where: { name: createIngredientDto.name },
    });
    if (ingredient !== null) {
      throw new ConflictException("Ingredient with this name already exists");
    }

    return this.database.ingredient.create({
      data: {
        name: createIngredientDto.name,
        description: createIngredientDto.description,
        alcoholic: (createIngredientDto.percentage ?? 0) > 0,
        percentage: createIngredientDto.percentage ?? 0,
        imageUrl: createIngredientDto.imageUrl,
      },
    });
  }

  async findAll(query: FilterIngredientDto) {
    return this.database.ingredient.findMany({
      where: {
        ...(query.id !== undefined && { id: query.id }),
        ...(query.name !== undefined && {
          name: { contains: query.name, mode: "insensitive" },
        }),
        ...(query.alcoholic !== undefined && { alcoholic: query.alcoholic }),
        ...(query.percentage !== undefined && { percentage: query.percentage }),
        ...(query.createdAt !== undefined && { createdAt: query.createdAt }),
        ...(query.updatedAt !== undefined && { updatedAt: query.updatedAt }),
        ...(query.cocktailsId !== undefined && {
          ingredientCocktail: {
            some: {
              cocktailId: query.cocktailsId,
            },
          },
        }),
      },
      orderBy: {
        [query.sortBy ?? "id"]: query.order ?? "asc",
      },
    });
  }

  async findOne(id: number): Promise<Ingredient> {
    const ingredient = await this.findIngredientOrThrow(id);
    return ingredient;
  }

  async update(id: number, updateIngredientDto: UpdateIngredientDto) {
    await this.findIngredientOrThrow(id);
    return this.database.ingredient.update({
      where: { id },
      data: {
        name: updateIngredientDto.name,
        description: updateIngredientDto.description,
        alcoholic: (updateIngredientDto.percentage ?? 0) > 0,
        percentage: updateIngredientDto.percentage ?? 0,
        imageUrl: updateIngredientDto.imageUrl,
      },
    });
  }

  async remove(id: number) {
    await this.findIngredientOrThrow(id);
    return this.database.ingredient.delete({
      where: { id },
    });
  }

  private async findIngredientOrThrow(id: number) {
    const ingredient = await this.database.ingredient.findUnique({
      where: { id },
    });
    if (ingredient === null) {
      throw new NotFoundException(
        `Ingredient with id ${id.toString()} not found`,
      );
    }
    return ingredient;
  }
}
