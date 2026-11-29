import React from 'react';
import { useCart } from '../context/CartContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useCart();
  if (!toastMessage) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '30px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(6, 18, 44, 0.95)',
        border: '1px solid #00d2ff',
        color: '#fff',
        padding: '14px 28px',
        borderRadius: '9999px',
        fontFamily: 'Outfit, sans-serif',
        fontSize: '0.92rem',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 210, 255, 0.4)',
        zIndex: 9999,
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}
    >
      <span style={{ color: '#00d2ff', fontSize: '1.1rem' }}>✨</span>
      <span>{toastMessage}</span>
    </div>
  );
};
