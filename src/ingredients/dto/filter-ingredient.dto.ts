import { Transform, Type } from "class-transformer";
import {
  IsBoolean,
  IsDate,
  IsIn,
  IsNumberString,
  IsOptional,
  IsString,
} from "class-validator";

import { BadRequestException } from "@nestjs/common";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class FilterIngredientDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumberString()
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
  @IsNumberString()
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
