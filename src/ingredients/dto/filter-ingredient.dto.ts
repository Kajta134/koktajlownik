import { Transform, Type } from "class-transformer";
import {
  IsBoolean,
  IsDate,
  IsIn,
  IsNumber,
  IsNumberString,
  IsOptional,
  IsString,
} from "class-validator";

import { BadRequestException } from "@nestjs/common";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class FilterIngredientDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === "true") {
      return true;
    }
    if (value === "false") {
      return false;
    }
    throw new BadRequestException("alcoholic must be a boolean string");
  })
  alcoholic?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  percentage?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  createdAt?: Date;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  updatedAt?: Date;

  @ApiPropertyOptional({
    description:
      "Return only ingredients which are part of the cocktail with the given ID",
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  cocktailsId?: number;

  @ApiPropertyOptional({
    enum: ["id", "name", "alcoholic", "percentage", "createdAt", "updatedAt"],
  })
  @IsOptional()
  @IsIn(["id", "name", "alcoholic", "percentage", "createdAt", "updatedAt"])
  sortBy?: string;

  @ApiPropertyOptional({
    enum: ["asc", "desc"],
  })
  @IsOptional()
  @IsIn(["asc", "desc"])
  order?: "asc" | "desc";
}
