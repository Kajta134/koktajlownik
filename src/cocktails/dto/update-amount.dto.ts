import { IsString } from "class-validator";

import { ApiProperty } from "@nestjs/swagger";

export class UpdateAmountDto {
  @ApiProperty()
  @IsString()
  amount: string;
}
