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

import { CreateIngredientDto } from "./dto/create-ingredient.dto";
import { FilterIngredientDto } from "./dto/filter-ingredient.dto";
import { UpdateIngredientDto } from "./dto/update-ingredient.dto";
import { IngredientsService } from "./ingredients.service";

@Controller("ingredients")
@ApiTags("Ingredients")
export class IngredientsController {
  constructor(private readonly ingredientsService: IngredientsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: "Create ingredient",
    description: "Create a new ingredient in the database.",
  })
  @ApiResponse({
    status: 201,
    description: "The ingredient has been successfully created.",
  })
  @ApiResponse({
    status: 409,
    description: "Ingredient with this name already exists",
  })
  async create(@Body() createIngredientDto: CreateIngredientDto) {
    return this.ingredientsService.create(createIngredientDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Get all ingredients",
    description: "Retrieve a list of all ingredients from the database.",
  })
  @ApiResponse({
    status: 200,
    description: "The list of ingredients has been successfully retrieved.",
  })
  async findAll(@Query() query: FilterIngredientDto) {
    return this.ingredientsService.findAll(query);
  }

  @Get(":id")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Get ingredient by ID",
    description: "Retrieve a specific ingredient by its ID.",
  })
  @ApiResponse({
    status: 200,
    description: "The ingredient has been successfully retrieved.",
  })
  @ApiResponse({
    status: 404,
    description: "ingredient with given id doesnt exists",
  })
  async findOne(@Param("id", ParseIntPipe) id: number) {
    return this.ingredientsService.findOne(id);
  }

  @Patch(":id")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Update ingredient",
    description: "Update an existing ingredient in the database.",
  })
  @ApiResponse({
    status: 200,
    description: "The ingredient has been successfully updated.",
  })
  @ApiResponse({
    status: 404,
    description: "ingredient with given id doesnt exists",
  })
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateIngredientDto: UpdateIngredientDto,
  ) {
    return this.ingredientsService.update(id, updateIngredientDto);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: "Delete ingredient",
    description: "Delete an ingredient from the database.",
  })
  @ApiResponse({
    status: 200,
    description: "The ingredient has been successfully deleted.",
  })
  @ApiResponse({
    status: 404,
    description: "ingredient with given id doesnt exists",
  })
  async remove(@Param("id", ParseIntPipe) id: number) {
    return this.ingredientsService.remove(id);
  }
}
