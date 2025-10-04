import { Type } from "class-transformer";
import { IsArray, IsOptional, IsString } from "class-validator";

import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateCocktailDto {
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

  @ApiProperty({
    type: [Number],
    description: "Array of ingredient IDs",
    isArray: true,
  })
  @IsArray()
  @Type(() => Object)
  ingredients: { id: number; amount: string }[];
}
