import { Module } from "@nestjs/common";

import { CocktailsModule } from "./cocktails/cocktails.module";
import { IngredientsModule } from "./ingredients/ingredients.module";

@Module({
  imports: [IngredientsModule, CocktailsModule],
})
export class AppModule {}
