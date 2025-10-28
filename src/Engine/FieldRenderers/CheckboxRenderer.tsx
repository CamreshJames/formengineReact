import React from 'react';
import type { FormField } from '../types';

interface CheckboxRendererProps {
  field: FormField;
  value: boolean;
  error?: string;
  onChange: (value: boolean) => void;
  onBlur?: () => void;
}

export const CheckboxRenderer: React.FC<CheckboxRendererProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur
}) => {
  return (
    <div className="field-container">
      <label className="checkbox-container">
        <input
          type="checkbox"
          checked={value || false}
          onChange={(e) => onChange(e.target.checked)}
          onBlur={onBlur}
          className={error ? 'error' : ''}
        />
        <span className="checkbox-label">
          {field.label}
          {field.rules?.required && <span className="required">*</span>}
        </span>
      </label>
      {error && <div className="field-error">{error}</div>}
    </div>
  );
};