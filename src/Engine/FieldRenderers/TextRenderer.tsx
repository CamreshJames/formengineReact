import React from 'react';
import type { FormField } from '../types';
import { BaseField } from './BaseField';

interface TextRendererProps {
  field: FormField;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

export const TextRenderer: React.FC<TextRendererProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur
}) => {
  return (
    <BaseField field={field} value={value} error={error} onChange={onChange} onBlur={onBlur}>
      <input
        type={field.inputType || 'text'}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={field.placeholder}
        className={`text-input ${error ? 'error' : ''}`}
      />
    </BaseField>
  );
};