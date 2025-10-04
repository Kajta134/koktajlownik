import { Ingredient } from "@prisma/client";
import { DatabaseService } from "src/database/database.service";
import { IngredientsService } from "src/ingredients/ingredients.service";

import { Injectable } from "@nestjs/common";

import { CreateCocktailDto } from "./dto/create-cocktail.dto";
import { UpdateCocktailDto } from "./dto/update-cocktail.dto";

@Injectable()
export class CocktailsService {
  constructor(
    private database: DatabaseService,
    private ingredientService: IngredientsService,
  ) {}

  async create(createCocktailDto: CreateCocktailDto) {
    const cocktail = await this.database.cocktail.create({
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
        await this.ingredientService.findOne(ingredient.id);
      await this.database.ingredientCocktail.create({
        data: {
          ingredientId: foundIngredient.id,
          cocktailId: cocktail.id,
          amount: ingredient.amount,
        },
      });

      await this.database.cocktail.update({
        where: { id: cocktail.id },
        data: {
          alcoholic:
            (await this.database.ingredientCocktail.findFirst({
              where: {
                cocktailId: cocktail.id,
                ingredient: { alcoholic: true },
              },
            })) !== null,
        },
      });
    }

    return this.database.cocktail.findUnique({
      where: { id: cocktail.id },
    });
  }

  async findAll() {
    return this.database.cocktail.findMany();
  }

  async findOne(id: number) {
    return this.database.cocktail.findUnique({
      where: { id },
    });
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
    return this.database.cocktail.delete({
      where: { id },
    });
  }
}
