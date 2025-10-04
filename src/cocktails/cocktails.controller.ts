import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

import { CocktailsService } from "./cocktails.service";
import { CreateCocktailDto } from "./dto/create-cocktail.dto";
import { ResponseCocktailDto } from "./dto/responce-cocktail.dto";
import { UpdateCocktailDto } from "./dto/update-cocktail.dto";

@Controller("cocktails")
@ApiTags("Cocktails")
export class CocktailsController {
  constructor(private readonly cocktailsService: CocktailsService) {}

  @Post()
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
  @ApiOperation({
    summary: "Get all cocktails",
    description: "Retrieve a list of all cocktails from the database.",
  })
  @ApiResponse({
    status: 200,
    description: "The list of cocktails has been successfully retrieved.",
  })
  async findAll() {
    return this.cocktailsService.findAll();
  }

  @Get(":id")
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
}
