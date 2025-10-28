import React from 'react';
import type { FormField } from '../types';
import { BaseField } from './BaseField';

interface NumberRendererProps {
  field: FormField;
  value: number;
  error?: string;
  onChange: (value: number) => void;
  onBlur?: () => void;
}

export const NumberRenderer: React.FC<NumberRendererProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur
}) => {
  const props = field.props || {};
  const { min, max, step, precision, prefix, suffix, thousandsSeparator } = props;

  const formatNumber = (num: number): string => {
    if (isNaN(num)) return '';
    
    let formatted = precision !== undefined 
      ? num.toFixed(precision)
      : num.toString();
    
    if (thousandsSeparator) {
      const parts = formatted.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousandsSeparator);
      formatted = parts.join('.');
    }
    
    return `${prefix || ''}${formatted}${suffix || ''}`;
  };

  const parseNumber = (str: string): number => {
    let cleaned = str;
    if (prefix) cleaned = cleaned.replace(prefix, '');
    if (suffix) cleaned = cleaned.replace(suffix, '');
    if (thousandsSeparator) cleaned = cleaned.replace(new RegExp(`\\${thousandsSeparator}`, 'g'), '');
    
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Allow empty input
    if (inputValue === '') {
      onChange(0);
      return;
    }
    
    const numValue = parseNumber(inputValue);
    onChange(numValue);
  };

  return (
    <BaseField field={field} value={value} error={error} onChange={onChange} onBlur={onBlur}>
      <input
        type="number"
        value={value || ''}
        onChange={handleChange}
        onBlur={onBlur}
        min={min}
        max={max}
        step={step}
        placeholder={field.placeholder}
        className={`number-input ${error ? 'error' : ''}`}
      />
      {(prefix || suffix || thousandsSeparator) && (
        <div className="number-display">
          {formatNumber(value || 0)}
        </div>
      )}
    </BaseField>
  );
};