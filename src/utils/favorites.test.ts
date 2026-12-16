// src/utils/favorites.test.ts
import { describe, it, expect } from 'vitest';
import { addFavorite, isFavorite } from './favorites';
import type { Meal } from '../types';

const makeMeal = (idMeal: string, strMeal: string): Meal => ({
  idMeal,
  strMeal,
  strCategory: 'Test',
  strArea: 'Test',
  strInstructions: '',
  strMealThumb: '',
});

describe('favorites utils', () => {
  const curry = makeMeal('1', 'Chicken Curry');
  const pasta = makeMeal('2', 'Pasta');

  it('addFavorite adds a meal to the list', () => {
    const result = addFavorite([curry], pasta);
    expect(result).toEqual([curry, pasta]);
  });

  it('addFavorite does not mutate the original list', () => {
    const list = [curry];
    addFavorite(list, pasta);
    expect(list).toEqual([curry]);
  });

  it('addFavorite does not add a duplicate', () => {
    const result = addFavorite([curry, pasta], makeMeal('1', 'Chicken Curry'));
    expect(result).toHaveLength(2);
    expect(result.filter((m) => m.idMeal === '1')).toHaveLength(1);
  });

  it('isFavorite returns true when the id is in the list', () => {
    expect(isFavorite([curry, pasta], '2')).toBe(true);
  });

  it('isFavorite returns false when the id is not in the list', () => {
    expect(isFavorite([curry], '2')).toBe(false);
    expect(isFavorite([], '1')).toBe(false);
  });
});
