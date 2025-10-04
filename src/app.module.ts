import { Module } from "@nestjs/common";

import { AppService } from "./app.service";
import { CocktailsModule } from "./cocktails/cocktails.module";
import { IngredientsModule } from "./ingredients/ingredients.module";

@Module({
  imports: [IngredientsModule, CocktailsModule],
  providers: [AppService],
})
export class AppModule {}
