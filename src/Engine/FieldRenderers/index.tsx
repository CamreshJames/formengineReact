import React from 'react';
import type { FormField } from '../types';
import { TextRenderer } from './TextRenderer';
import { TextareaRenderer } from './TextareaRenderer';
import { SelectRenderer } from './SelectRenderer';
import { MultiselectRenderer } from './MultiselectRenderer';
import { RadioRenderer } from './RadioRenderer';
import { CheckboxRenderer } from './CheckboxRenderer';
import { SwitchRenderer } from './SwitchRenderer';
import { NumberRenderer } from './NumberRenderer';
import { DateRenderer } from './DateRenderer';
import { FileRenderer } from './FileRenderer';

interface FieldRendererProps {
  field: FormField;
  value: any;
  error?: string;
  onChange: (value: any) => void;
  onBlur?: () => void;
}

export const FieldRenderer: React.FC<FieldRendererProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur
}) => {
  switch (field.renderer) {
    case 'text':
      return (
        <TextRenderer
          field={field}
          value={value}
          error={error}
          onChange={onChange}
          onBlur={onBlur}
        />
      );
    
    case 'textarea':
      return (
        <TextareaRenderer
          field={field}
          value={value}
          error={error}
          onChange={onChange}
          onBlur={onBlur}
        />
      );
    
    case 'select':
      return (
        <SelectRenderer
          field={field}
          value={value}
          error={error}
          onChange={onChange}
          onBlur={onBlur}
        />
      );
    
    case 'multiselect':
      return (
        <MultiselectRenderer
          field={field}
          value={value}
          error={error}
          onChange={onChange}
          onBlur={onBlur}
        />
      );
    
    case 'radio':
      return (
        <RadioRenderer
          field={field}
          value={value}
          error={error}
          onChange={onChange}
          onBlur={onBlur}
        />
      );
    
    case 'checkbox':
      return (
        <CheckboxRenderer
          field={field}
          value={value}
          error={error}
          onChange={onChange}
          onBlur={onBlur}
        />
      );
    
    case 'switch':
      return (
        <SwitchRenderer
          field={field}
          value={value}
          error={error}
          onChange={onChange}
          onBlur={onBlur}
        />
      );
    
    case 'number':
      return (
        <NumberRenderer
          field={field}
          value={value}
          error={error}
          onChange={onChange}
          onBlur={onBlur}
        />
      );
    
    case 'date':
      return (
        <DateRenderer
          field={field}
          value={value}
          error={error}
          onChange={onChange}
          onBlur={onBlur}
        />
      );
    
    case 'file':
      return (
        <FileRenderer
          field={field}
          value={value}
          error={error}
          onChange={onChange}
          onBlur={onBlur}
        />
      );
    
    default:
      return (
        <div className="field-error">
          Unknown field renderer: {field.renderer}
        </div>
      );
  }
};