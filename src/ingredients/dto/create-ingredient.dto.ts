import { IsNumber, IsString } from "class-validator";

import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateIngredientDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiPropertyOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsNumber()
  percentage?: number | null;

  @ApiPropertyOptional()
  @IsString()
  imageUrl?: string;
}
