import React from 'react';
import type { FormField } from '../types';
import { BaseField } from './BaseField';

interface DateRendererProps {
  field: FormField;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

export const DateRenderer: React.FC<DateRendererProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur
}) => {
  const props = field.props || {};
  const { minDate, maxDate } = props;

  const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  const minDateStr = minDate ? formatDate(minDate) : undefined;
  const maxDateStr = maxDate ? formatDate(maxDate) : undefined;

  return (
    <BaseField field={field} value={value} error={error} onChange={onChange} onBlur={onBlur}>
      <input
        type="date"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        min={minDateStr}
        max={maxDateStr}
        placeholder={field.placeholder}
        className={`date-input ${error ? 'error' : ''}`}
      />
    </BaseField>
  );
};