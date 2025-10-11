import { Type } from "class-transformer";
import { IsArray, IsString } from "class-validator";

import { ApiProperty } from "@nestjs/swagger";

class AddIngredientDto {
  @ApiProperty()
  @IsString()
  id: number;

  @ApiProperty()
  @IsString()
  amount: string;
}

export class UpdateManyIngredientsDto {
  @ApiProperty({ type: AddIngredientDto, isArray: true })
  @IsArray()
  @Type(() => AddIngredientDto)
  ingredients: AddIngredientDto[];
}
