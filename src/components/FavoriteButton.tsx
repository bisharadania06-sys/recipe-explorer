// src/components/FavoriteButton.tsx
import React from 'react';

interface FavoriteButtonProps {
  onAdd: () => void;
  isFavorite: boolean;
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({ onAdd, isFavorite }) => {
  return (
    <button
      type="button"
      onClick={onAdd}
      disabled={isFavorite}
      style={{
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        border: 'none',
        backgroundColor: isFavorite ? '#ccc' : '#ff9800',
        color: '#fff',
        fontWeight: 'bold',
        cursor: isFavorite ? 'default' : 'pointer',
      }}
    >
      {isFavorite ? 'במועדפים ★' : 'הוסף למועדפים ☆'}
    </button>
  );
};
