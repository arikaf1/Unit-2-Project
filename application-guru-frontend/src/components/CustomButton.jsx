import React from 'react';

// Reusable styled button component used across forms and cards
function CustomButton({ onClick, children, type = "button", style = {} }) {
  return (
    <button 
      type={type}
      onClick={onClick} 
      className="action-btn"
      style={{ ...style }}
    >
      {children}
    </button>
  );
}

export default CustomButton;
