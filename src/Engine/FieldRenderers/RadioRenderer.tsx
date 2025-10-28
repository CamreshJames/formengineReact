import React from 'react';
import type { FormField } from '../types';
import { BaseField } from './BaseField';

interface RadioRendererProps {
  field: FormField;
  value: any;
  error?: string;
  onChange: (value: any) => void;
  onBlur?: () => void;
}

export const RadioRenderer: React.FC<RadioRendererProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur
}) => {
  const options = field.props?.options || [];

  return (
    <BaseField field={field} value={value} error={error} onChange={onChange} onBlur={onBlur}>
      <div className="radio-group">
        {options.map((option, index) => (
          <label key={index} className="radio-option">
            <input
              type="radio"
              name={field.id}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e.target.value)}
              onBlur={onBlur}
            />
            <span className="radio-label">{option.label}</span>
          </label>
        ))}
      </div>
    </BaseField>
  );
};