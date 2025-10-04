export interface IngredientResponseDTO {
  id: number;
  name: string;
  amount?: string | null;
  alcoholic: boolean;
  percentage: number;
  imageUrl?: string | null;
}

export class ResponseCocktailDto {
  id: number;
  name: string;
  category: string;
  instructions: string;
  imageUrl?: string | null;
  alcoholic: boolean;
  ingredients: IngredientResponseDTO[];
}
