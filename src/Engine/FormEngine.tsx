import React, { useState, useCallback, useEffect } from 'react';
import type { FormSchema, FormValues, FormErrors } from './types';
import { FormValidator } from './validation';
import { LayoutRenderer } from './Layout/LayoutRenderer';
import './FormEngine.css';

//kind
interface FormEngineProps {
  schema: FormSchema;
  initialValues?: FormValues;
  onSubmit?: (values: FormValues) => void;
  onChange?: (values: FormValues, errors: FormErrors) => void;
  className?: string;
}

export const FormEngine: React.FC<FormEngineProps> = ({
  schema,
  initialValues = {},
  onSubmit,
  onChange,
  className = ''
}) => {
  const [values, setValues] = useState<FormValues>(() => {
    const defaultValues: FormValues = {};

    // Set default values from schema
    Object.keys(schema.fields).forEach(fieldId => {
      const field = schema.fields[fieldId];
      if (field.defaultValue !== undefined) {
        defaultValues[fieldId] = field.defaultValue;
      }
    });

    return { ...defaultValues, ...initialValues };
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());

  // Validate form whenever values change
  useEffect(() => {
    const newErrors = FormValidator.validateForm(schema, values);
    setErrors(newErrors);
    onChange?.(values, newErrors);
  }, [values, schema, onChange]);

  const handleFieldChange = useCallback((fieldId: string, value: any) => {
    setValues(prev => ({
      ...prev,
      [fieldId]: value
    }));
  }, []);

  const handleFieldBlur = useCallback((fieldId: string) => {
    // Mark field as touched when it loses focus
    setTouchedFields(prev => new Set(prev).add(fieldId));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched on submit
    const allFieldIds = Object.keys(schema.fields);
    setTouchedFields(new Set(allFieldIds));

    // Validate entire form
    const formErrors = FormValidator.validateForm(schema, values);
    setErrors(formErrors);

    // Submit if no errors
    if (Object.keys(formErrors).length === 0) {
      onSubmit?.(values);
    }
  };

  const isFormValid = Object.keys(errors).length === 0;
  const hasRequiredFields = Object.values(schema.fields).some(field => field.rules?.required);

  return (
    <form onSubmit={handleSubmit} className={`form-engine ${className}`}>
      {schema.meta.title && (
        <div className="form-header">
          <h2 className="form-title">{schema.meta.title}</h2>
          {schema.meta.subtitle && (
            <p className="form-subtitle">{schema.meta.subtitle}</p>
          )}
          {schema.meta.description && (
            <p className="form-description">{schema.meta.description}</p>
          )}
        </div>
      )}

      <div className="form-content">
        {schema.layout.map((layoutNode, index) => (
          <LayoutRenderer
            key={index}
            node={layoutNode}
            schema={schema}
            values={values}
            errors={errors}
            touchedFields={touchedFields}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
          />
        ))}
      </div>

      {onSubmit && (
        <div className="form-footer">
          <button
            type="submit"
            className={`form-submit ${isFormValid ? 'valid' : 'invalid'}`}
            disabled={!isFormValid}
          >
            Submit
          </button>
          {hasRequiredFields && (
            <p className="form-required-note">
              <span className="required">*</span> Required fields
            </p>
          )}
        </div>
      )}
    </form>
  );
};