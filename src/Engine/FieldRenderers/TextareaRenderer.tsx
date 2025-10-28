import React from 'react';
import type { FormField } from '../types';
import { BaseField } from './BaseField';

interface TextareaRendererProps {
  field: FormField;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

export const TextareaRenderer: React.FC<TextareaRendererProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur
}) => {
  const minRows = field.props?.minRows || 3;
  const maxRows = field.props?.maxRows || 8;

  return (
    <BaseField field={field} value={value} error={error} onChange={onChange} onBlur={onBlur}>
      <textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={field.placeholder}
        rows={minRows}
        className={`textarea-input ${error ? 'error' : ''}`}
        style={{ 
          minHeight: `${minRows * 1.5}rem`,
          maxHeight: `${maxRows * 1.5}rem`,
          resize: 'vertical'
        }}
      />
    </BaseField>
  );
};