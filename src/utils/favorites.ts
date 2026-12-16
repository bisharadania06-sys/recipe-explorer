// src/utils/favorites.ts
import type { Meal } from '../types';

export const isFavorite = (list: Meal[], id: string): boolean =>
  list.some((meal) => meal.idMeal === id);

export const addFavorite = (list: Meal[], meal: Meal): Meal[] =>
  isFavorite(list, meal.idMeal) ? list : [...list, meal];
