import React from 'react';
import type { FormField } from '../types';

interface BaseFieldProps {
  field: FormField;
  value: any;
  error?: string;
  onChange: (value: any) => void;
  onBlur?: () => void;
  children: React.ReactNode;
}

export const BaseField: React.FC<BaseFieldProps> = ({
  field,
  error,
  children
}) => {
  return (
    <div className="field-container">
      <label className="field-label">
        {field.label}
        {field.rules?.required && <span className="required">*</span>}
      </label>
      <div className="field-input">
        {children}
      </div>
      {error && <div className="field-error">{error}</div>}
    </div>
  );
};