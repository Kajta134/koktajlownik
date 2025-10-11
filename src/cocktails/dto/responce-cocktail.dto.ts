import { Type } from "class-transformer";
import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
} from "class-validator";

import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class IngredientResponseDTO {
  @ApiProperty()
  @IsNumber()
  id: number;

  @ApiProperty()
  @IsString()
  name: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  amount?: string | null;

  @ApiProperty()
  @IsBoolean()
  alcoholic: boolean;

  @ApiProperty()
  @IsNumber()
  percentage: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  imageUrl?: string | null;
}

export class ResponseCocktailDto {
  @ApiProperty()
  @IsNumber()
  id: number;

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
  @ApiProperty()
  @IsBoolean()
  alcoholic: boolean;
  @ApiProperty({ type: IngredientResponseDTO, isArray: true })
  @Type(() => IngredientResponseDTO)
  @IsArray()
  ingredients: IngredientResponseDTO[];
}
