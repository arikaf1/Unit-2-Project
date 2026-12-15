import React from 'react';

// Reusable labeled text input component used in forms
function FormInput({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <>
      <label style={{ display: 'block', fontSize: '14px', marginBottom: '4px' }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="form-input-field"
        placeholder={placeholder}
      />
    </>
  );
}

export default FormInput;
