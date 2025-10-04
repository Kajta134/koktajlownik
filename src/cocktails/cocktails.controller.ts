import { IngredientCocktail } from "@prisma/client";

import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

import { CocktailsService } from "./cocktails.service";
import { CreateCocktailDto } from "./dto/create-cocktail.dto";
import { FilterCocktailDto } from "./dto/filter-cocktail.dto";
import { ResponseCocktailDto } from "./dto/responce-cocktail.dto";
import { UpdateAmountDto } from "./dto/update-amount.dto";
import { UpdateCocktailDto } from "./dto/update-cocktail.dto";
import { UpdateCocktailIngredientsDto } from "./dto/update-coctail-ingredients.dto";

@Controller("cocktails")
@ApiTags("Cocktails")
export class CocktailsController {
  constructor(private readonly cocktailsService: CocktailsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: "Create a new cocktail",
    description: "Create a new cocktail in the database.",
  })
  @ApiResponse({
    status: 201,
    description: "The cocktail has been successfully created.",
  })
  @ApiResponse({
    status: 409,
    description: "Conflict error. The cocktail could not be created.",
  })
  @ApiResponse({
    status: 404,
    description: "Ingredient not found.",
  })
  async create(@Body() createCocktailDto: CreateCocktailDto) {
    return this.cocktailsService.create(createCocktailDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Get all cocktails",
    description: "Retrieve a list of all cocktails from the database.",
  })
  @ApiResponse({
    status: 200,
    description: "The list of cocktails has been successfully retrieved.",
  })
  async findAll(@Query() query: FilterCocktailDto) {
    return this.cocktailsService.findAll(query);
  }

  @Get(":id")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Get cocktail by ID",
    description: "Retrieve a specific cocktail by its ID.",
  })
  @ApiResponse({
    status: 200,
    description: "The cocktail has been successfully retrieved.",
    type: ResponseCocktailDto,
  })
  @ApiResponse({
    status: 404,
    description: "Cocktail not found.",
  })
  async findOne(@Param("id", ParseIntPipe) id: number) {
    return this.cocktailsService.findOne(id);
  }

  @Patch(":id")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Update cocktail",
    description: "Update an existing cocktail in the database.",
  })
  @ApiResponse({
    status: 200,
    description: "The cocktail has been successfully updated.",
  })
  @ApiResponse({
    status: 404,
    description: "Cocktail not found.",
  })
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateCocktailDto: UpdateCocktailDto,
  ) {
    return this.cocktailsService.update(id, updateCocktailDto);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: "Delete cocktail",
    description: "Delete a cocktail from the database.",
  })
  @ApiResponse({
    status: 204,
    description: "The cocktail has been successfully deleted.",
  })
  @ApiResponse({
    status: 404,
    description: "Cocktail not found.",
  })
  async remove(@Param("id", ParseIntPipe) id: number) {
    return this.cocktailsService.remove(id);
  }

  @Post(":id/ingredients")
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: "Add multiple ingredients to cocktail",
    description: "Add multiple ingredients to an existing cocktail.",
  })
  @ApiResponse({
    status: 201,
    description:
      "The ingredients have been successfully added to the cocktail.",
  })
  @ApiResponse({
    status: 404,
    description: "Cocktail or ingredient not found.",
  })
  async addManyIngredients(
    @Param("id", ParseIntPipe) cocktailId: number,
    @Body()
    ingredients: UpdateCocktailIngredientsDto,
  ) {
    return this.cocktailsService.addManyIngredients(
      cocktailId,
      ingredients.ingredients,
    );
  }

  @Post(":id/ingredients/:ingredientId")
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: "Add ingredient to cocktail",
    description: "Add an ingredient to an existing cocktail.",
  })
  @ApiResponse({
    status: 201,
    description: "The ingredient has been successfully added to the cocktail.",
  })
  @ApiResponse({
    status: 404,
    description: "Cocktail or ingredient not found.",
  })
  async addIngredient(
    @Param("id", ParseIntPipe) cocktailId: number,
    @Param("ingredientId", ParseIntPipe) ingredientId: number,
    @Body() amount: UpdateAmountDto,
  ) {
    return this.cocktailsService.addIngredient(
      cocktailId,
      ingredientId,
      amount.amount,
    );
  }

  @Delete(":id/ingredients/:ingredientId")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: "Remove ingredient from cocktail",
    description: "Remove an ingredient from an existing cocktail.",
  })
  @ApiResponse({
    status: 204,
    description:
      "The ingredient has been successfully removed from the cocktail.",
  })
  @ApiResponse({
    status: 404,
    description: "Cocktail or ingredient not found.",
  })
  async removeIngredient(
    @Param("id", ParseIntPipe) cocktailId: number,
    @Param("ingredientId", ParseIntPipe) ingredientId: number,
  ): Promise<IngredientCocktail> {
    return this.cocktailsService.removeIngredient(cocktailId, ingredientId);
  }
}
