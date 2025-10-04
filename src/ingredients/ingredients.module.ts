import { DatabaseModule } from "src/database/database.module";

import { Module } from "@nestjs/common";

import { IngredientsController } from "./ingredients.controller";
import { IngredientsService } from "./ingredients.service";

@Module({
  controllers: [IngredientsController],
  providers: [IngredientsService],
  imports: [DatabaseModule],
  exports: [IngredientsService],
})
export class IngredientsModule {}
