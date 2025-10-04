import { Type } from "class-transformer";
import { IsArray, IsString } from "class-validator";

import { ApiProperty } from "@nestjs/swagger";

class IngredientDto {
  @ApiProperty()
  @IsString()
  id: number;

  @ApiProperty()
  @IsString()
  amount: string;
}

export class UpdateCocktailIngredientsDto {
  @ApiProperty({ type: IngredientDto, isArray: true })
  @IsArray()
  @Type(() => IngredientDto)
  ingredients: IngredientDto[];
}
