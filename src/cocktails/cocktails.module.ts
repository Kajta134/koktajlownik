import { DatabaseModule } from "src/database/database.module";
import { IngredientsModule } from "src/ingredients/ingredients.module";

import { Module } from "@nestjs/common";

import { CocktailsController } from "./cocktails.controller";
import { CocktailsService } from "./cocktails.service";

@Module({
  controllers: [CocktailsController],
  providers: [CocktailsService],
  imports: [DatabaseModule, IngredientsModule],
})
export class CocktailsModule {}
