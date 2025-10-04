import { IsOptional, IsString } from "class-validator";

import { ApiProperty, ApiPropertyOptional, PartialType } from "@nestjs/swagger";

export class CreateCocktailDtoWithoutIngredients {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  category: string;

  @ApiProperty()
  @IsString()
  instructions: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  imageUrl?: string | null;
}

export class UpdateCocktailDto extends PartialType(
  CreateCocktailDtoWithoutIngredients,
) {}
