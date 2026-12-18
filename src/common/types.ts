export type Meal = {
  _id?: string;
  id?: string;
  recipeName?: string;
  plannedDate: string | Date;
  [key: string]: unknown;
};

export type Ingredient = {
  _id?: string;
  name: string;
  amount: number;
  units: string;
  [key: string]: unknown;
};

export type Recipe = {
  _id?: string;
  id?: string;
  name: string;
  ingredients: Ingredient[];
  [key: string]: unknown;
};

export type StockUserInfo = {
  cashValue: number;
  sharesValue: number;
  numberOfSharesOwned: number;
  symbol?: string;
  currentSharePrice?: number;
  historyUpdatedAt?: string;
};

export type GitHubProfile = {
  id?: number | string;
  login?: string;
  name?: string;
  avatar_url?: string;
  html_url?: string;
  public_repos?: number;
  followers?: number;
  following?: number;
  [key: string]: unknown;
};

export type Todo = {
  id: number | string;
  title: string;
  completed?: boolean;
  [key: string]: unknown;
};
