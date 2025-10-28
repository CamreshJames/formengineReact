import React from 'react';
import type { FormField } from '../types';
import { BaseField } from './BaseField';

interface SwitchRendererProps {
  field: FormField;
  value: boolean;
  error?: string;
  onChange: (value: boolean) => void;
  onBlur?: () => void;
}

export const SwitchRenderer: React.FC<SwitchRendererProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur
}) => {
  return (
    <BaseField field={field} value={value} error={error} onChange={onChange} onBlur={onBlur}>
      <label className="switch-container">
        <input
          type="checkbox"
          checked={value || false}
          onChange={(e) => onChange(e.target.checked)}
          onBlur={onBlur}
          className="switch-input"
        />
        <span className="switch-slider"></span>
      </label>
    </BaseField>
  );
};