import { DatabaseModule } from "src/database/database.module";

import { Module } from "@nestjs/common";

import { CocktailsController } from "./cocktails.controller";
import { CocktailsService } from "./cocktails.service";

@Module({
  controllers: [CocktailsController],
  providers: [CocktailsService],
  imports: [DatabaseModule],
})
export class CocktailsModule {}
